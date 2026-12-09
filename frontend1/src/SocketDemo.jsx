import { useEffect } from "react"
import socket from "./socket"
import { Button } from "./components/ui/button"

const SocketDemo = () => {
    const sendMessage = () => {
        socket.emit('send_message', "hello server from client")
    }

    useEffect(() => {
        socket.connect()
        socket.on('welcome', (msg) => {
            console.log(msg)
        })
    }, [])

    useEffect(() => {
        socket.connect()
        socket.on("connect", () => {
            console.log("connected to server")
            console.log("SocketId:", socket.id)
        })
        socket.on("disconnect", () => {
            console.log("disconnected from server")
        })
        return () => {
            socket.off("connect")
            socket.off("disconnect")
            socket.disconnect()
        }
    }, [])

    return (
        <div>
            <h1>SocketDemo</h1>
            <Button onClick={sendMessage}>
                send message
            </Button>
        </div>
    )
}

export default SocketDemo
