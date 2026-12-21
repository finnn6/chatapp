const mongoose = require('mongoose')
const ChatRoom = require('../models/ChatRoom')

async function findRoomForParticipant(roomId, userId) {
    if (!mongoose.isObjectIdOrHexString(roomId)) {
        return null
    }

    const room = await ChatRoom.findOne({
      _id: roomId,
      'participants.user': userId,
      // 'leftParticipants.user': { $ne: req.user.id }
    })

    return room
}

module.exports = { findRoomForParticipant }