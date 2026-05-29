

import {
  useEffect,
  useRef,
  useState
} from "react";

import io from "socket.io-client";

import ChatBox from "./ChatBox";

const socket = io("http://localhost:5000");

const servers = {
  iceServers: [
    {
      urls: "stun:stun.l.google.com:19302"
    }
  ]
};

function VideoCall() {

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);

  const peerConnection = useRef(null);
  const localStream = useRef(null);

  const [roomId] = useState("room1");

  const [messages, setMessages] = useState([]);

  const [remoteUserId, setRemoteUserId] =
    useState("");

  useEffect(() => {

    startLocalStream();

    socket.emit("join-room", roomId);

    socket.on("user-joined", ({ userId }) => {

      console.log("User Joined:", userId);

      setRemoteUserId(userId);

    });

    socket.on(
      "offer",
      async ({ offer, userId }) => {

        console.log("Offer Received");

        setRemoteUserId(userId);

        await createAnswer(offer);

      }
    );

    socket.on(
      "answer",
      async ({ answer, userId }) => {

        console.log("Answer Received");

        setRemoteUserId(userId);

        if (peerConnection.current) {

          await peerConnection.current
            .setRemoteDescription(answer);

        }

      }
    );

    socket.on(
      "ice-candidate",
      async (candidate) => {

        try {

          if (peerConnection.current) {

            await peerConnection.current
              .addIceCandidate(candidate);

          }

        } catch (error) {

          console.log(error);

        }

      }
    );

    socket.on(
      "chat-message",
      (message) => {

        setMessages((prev) => [
          ...prev,
          `Remote: ${message}`
        ]);

      }
    );

    return () => {

      socket.off("offer");
      socket.off("answer");
      socket.off("ice-candidate");
      socket.off("chat-message");
      socket.off("user-joined");

    };

  }, []);

  const startLocalStream = async () => {

    try {

      const stream =
        await navigator.mediaDevices
          .getUserMedia({
            video: true,
            audio: true
          });

      localStream.current = stream;

      if (localVideoRef.current) {

        localVideoRef.current.srcObject =
          stream;

      }

      createPeerConnection();

      stream.getTracks().forEach((track) => {

        peerConnection.current.addTrack(
          track,
          stream
        );

      });

    } catch (error) {

      console.log(error);

    }

  };

  const createPeerConnection = () => {

    peerConnection.current =
      new RTCPeerConnection(servers);

    peerConnection.current.onicecandidate =
      (event) => {

        if (event.candidate) {

          socket.emit("ice-candidate", {
            roomId,
            candidate: event.candidate
          });

        }

      };

    peerConnection.current.ontrack =
      (event) => {

        if (remoteVideoRef.current) {

          remoteVideoRef.current.srcObject =
            event.streams[0];

        }

      };

    peerConnection.current
      .onconnectionstatechange = () => {

        console.log(
          "Connection State:",
          peerConnection.current
            .connectionState
        );

      };

  };

  const createOffer = async () => {

    try {

      if (!peerConnection.current) {

        console.log(
          "Peer connection not ready"
        );

        return;

      }

      console.log("Creating Offer");

      const offer =
        await peerConnection.current
          .createOffer();

      await peerConnection.current
        .setLocalDescription(offer);

      socket.emit("offer", {
        roomId,
        offer
      });

      console.log("Offer Sent");

    } catch (error) {

      console.log(error);

    }

  };

  const createAnswer = async (offer) => {

    try {

      await peerConnection.current
        .setRemoteDescription(offer);

      console.log("Creating Answer");

      const answer =
        await peerConnection.current
          .createAnswer();

      await peerConnection.current
        .setLocalDescription(answer);

      socket.emit("answer", {
        roomId,
        answer
      });

      console.log("Answer Sent");

    } catch (error) {

      console.log(error);

    }

  };

  const shareScreen = async () => {

    try {

      const screenStream =
        await navigator.mediaDevices
          .getDisplayMedia({
            video: true
          });

      const screenTrack =
        screenStream.getTracks()[0];

      const sender =
        peerConnection.current
          .getSenders()
          .find(
            (s) =>
              s.track &&
              s.track.kind === "video"
          );

      if (sender) {

        sender.replaceTrack(screenTrack);

      }

      screenTrack.onended = () => {

        const videoTrack =
          localStream.current
            .getVideoTracks()[0];

        if (sender) {

          sender.replaceTrack(videoTrack);

        }

      };

    } catch (error) {

      console.log(error);

    }

  };



  const sendMessage = (message) => {

    setMessages((prev) => [
      ...prev,
      `You: ${message}`
    ]);

    socket.emit("chat-message", {
      roomId,
      message
    });

  };

  return (

    <div className="container">

      <h1>
        WebRTC Video Calling App
      </h1>

      <h3>
        Connected User:
        {" "}
        {remoteUserId || "Waiting..."}
      </h3>

      <div className="video-container">

        <video
          ref={localVideoRef}
          autoPlay
          playsInline
          muted
          className="video"
        />

        <video
          ref={remoteVideoRef}
          autoPlay
          playsInline
          className="video"
        />

      </div>

      {/* <div className="buttons">

        <button onClick={createOffer}>
          Start Call
        </button>

        <button onClick={shareScreen}>
          Share Screen
        </button>

      </div> */}
      <div className="buttons">

  <button onClick={createOffer}>
    Start Call
  </button>

  <button onClick={shareScreen}>
    Share Screen
  </button>

 

</div>

      <ChatBox
        sendMessage={sendMessage}
        messages={messages}
      />

    </div>

  );

}

export default VideoCall;