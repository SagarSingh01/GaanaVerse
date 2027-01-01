const jwt = require('jsonwebtoken')
const musicModel = require('../models/music.model')
const { uploadFile } = require('../services/storage.service')
const albumModel = require('../models/album.model')

async function createMusic(req, res) {

    const { title } = req.body
    const file = req.file

    const result = await uploadFile(file.buffer.toString("base64"))

    const music = await musicModel.create({
        uri: result.url,
        title,
        artist: req.user.id
    })

    res.status(201).json({
        message: "Music Created Successfully",
        music: {
            id: music._id,
            title: music.title,
            uri: music.uri,
            artist: music.artist
        }
    })

}

async function createAlbum(req, res) {

    const { title, musics } = req.body

    const album = await albumModel.create({
        title,
        artist: req.user.id,
        musics: musics
    })

    res.status(201).json({
        message: "Album Created Successfully",
        album: {
            id: album._id,
            title: album.title,
            artist: album.artist,
            musics: album.musics
        }
    })
}

async function getAllMusics(req, res) {

    const musics = await musicModel.find().populate("artist", "username email")

    res.status(200).json({
        message: "Musics Fetched Successfully",
        musics
    })
}

async function deleteMusic(req, res) {
    try {
        const { id } = req.params
        const music = await musicModel.findByIdAndDelete(id)

        if(!music) {
            return res.status(404).json({
                message: "Music not found"
            })
        }

        return res.status(200).json({
            message: "Music Deleted Successfully",
            music
        })

    } catch (err) {
        console.log(err)
        return res.status(500).json({
            message: "Internal server error"
        })
    }
}

module.exports = { createMusic, createAlbum, getAllMusics, deleteMusic }