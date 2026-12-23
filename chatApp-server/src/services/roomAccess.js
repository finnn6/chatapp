const mongoose = require('mongoose')
const ChatRoom = require('../models/ChatRoom')

async function findRoomForParticipant(roomId, userId) {
    if (!mongoose.isObjectIdOrHexString(roomId)) {
        return null
    }

    const participatingRoom  = await ChatRoom.findOne({
      _id: roomId,
      'participants.user': userId,
    })

    return participatingRoom 
}

module.exports = { findRoomForParticipant }