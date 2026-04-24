"use client"

import { useEffect, useRef, useState } from "react"
import { io } from "socket.io-client"
import { useUser, useAuth, useClerk } from "@clerk/nextjs"
import { motion } from "framer-motion"
import DailyIframe from "@daily-co/daily-js"
import { Mic, MicOff, Video, VideoOff, LogOut } from "lucide-react"

let socket

// ---------------- PROFILE BAR ----------------
const ProfileBar = ({ user, signOut }) => (
  <div className="absolute top-4 left-4 right-4 flex justify-between items-center text-gray-600 z-20 overflow-hidden">

    <div className="text-sm">
      <p className="font-semibold">{user?.firstName || "User"}</p>
      <p className="text-xs text-gray-500">{user?.primaryEmailAddress?.emailAddress}</p>
    </div>

    <button
      onClick={() => signOut(() => (window.location.href = "/"))}
      className="flex items-center gap-2 px-3 py-2 bg-white text-black rounded-xl"
    >
      <LogOut size={16} />
      Logout
    </button>

  </div>
)

export default function MainPage() {
  const { user } = useUser()
  const { getToken } = useAuth()
  const { signOut } = useClerk()

  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const callFrameRef = useRef(null)

  const [status, setStatus] = useState("preview")
  const [roomUrl, setRoomUrl] = useState(null)
  const [time, setTime] = useState(120)

  const [micOn, setMicOn] = useState(true)
  const [camOn, setCamOn] = useState(true)

  useEffect(() => {
    socket = io(process.env.NEXT_PUBLIC_BACKEND_URL)
    return () => socket.disconnect()
  }, [])

  useEffect(() => {
    async function setupCamera() {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      })

      streamRef.current = stream
      if (videoRef.current) videoRef.current.srcObject = stream
    }

    setupCamera()

    return () => {
      streamRef.current?.getTracks().forEach(t => t.stop())
    }
  }, [])

  const toggleMic = () => {
    const track = streamRef.current?.getAudioTracks()[0]
    if (!track) return
    track.enabled = !track.enabled
    setMicOn(track.enabled)
  }

  const toggleCam = () => {
    const track = streamRef.current?.getVideoTracks()[0]
    if (!track) return
    track.enabled = !track.enabled
    setCamOn(track.enabled)
  }

  const startRando = async () => {
    setStatus("searching")

    const token = await getToken()

    socket.emit("join_queue", {
      token,
      userId: user.id,
      username: user.username || "user"
    })

    socket.on("matched", (data) => {
      setRoomUrl(data.roomUrl)
      setStatus("matched")
    })

    socket.on("timer", (t) => setTime(t))

    socket.on("end_call", () => {
      callFrameRef.current?.destroy()
      setStatus("ended")
    })
  }

  useEffect(() => {
    if (!roomUrl) return

    const frame = DailyIframe.createFrame({
      iframeStyle: {
        width: "100%",
        height: "100%",
        border: "0"
      }
    })

    callFrameRef.current = frame

    frame.on('joined-meeting', () => {
      setStatus("in_call")
    })

    frame.join({ url: roomUrl })
  }, [roomUrl])

  // ---------------- PREVIEW ----------------
  if (status === "preview") {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center text-black overflow-hidden">

        <ProfileBar user={user} signOut={signOut} />

        <div className="w-[320px] h-[480px] rounded-2xl overflow-hidden border border-purple-200 relative bg-black">

          <video
            ref={videoRef}
            autoPlay
            muted
            className="w-full h-full object-cover"
          />

          {/* ICON CONTROLS */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4">

            <button
              onClick={toggleMic}
              className="p-3 rounded-full bg-white text-black"
            >
              {micOn ? <Mic size={18} /> : <MicOff size={18} />}
            </button>

            <button
              onClick={toggleCam}
              className="p-3 rounded-full bg-white text-black"
            >
              {camOn ? <Video size={18} /> : <VideoOff size={18} />}
            </button>

          </div>

        </div>

        <motion.button
          onClick={startRando}
          className="mt-6 px-10 py-4 bg-purple-600 text-white rounded-2xl shadow-lg"
          whileHover={{ scale: 1.05 }}
        >
          Join Match
        </motion.button>

      </div>
    )
  }

  // ---------------- SEARCHING ----------------
  if (status === "searching") {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center overflow-hidden">

        <ProfileBar user={user} signOut={signOut} />

        <motion.h1
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-black text-xl"
        >
          Finding someone...
        </motion.h1>

      </div>
    )
  }

  // ---------------- MATCHED ----------------
  if (status === "matched") {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center overflow-hidden">

        <ProfileBar user={user} signOut={signOut} />

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center text-black"
        >
          <h1 className="text-2xl font-semibold text-purple-600">
            Connected
          </h1>
          <p className="text-gray-500">Starting call...</p>
        </motion.div>

      </div>
    )
  }

  // ---------------- VIDEO ----------------
  if (status === "in_call") {
    return (
      <div className="min-h-screen bg-black relative overflow-hidden">

        <div className="absolute top-4 left-4 text-white bg-white/10 px-4 py-2 rounded-xl backdrop-blur">
          {time}s
        </div>

        <div className="w-full h-screen" />

      </div>
    )
  }

  return null
}