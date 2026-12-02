const express = require("express")
const cors = require("cors")
const Song = require("./models/song")

const app = express()
app.use(cors())


//we need to once activate that we are going to be using json
app.use(express.json())

//router for routing our urls

const router = express()
express.Router()

//grab all songs from the db
//we can use the built in find method from Mongodb to grab all the songs
//this will be a get request since we are grabbing
router.get("/songs", async(req,res) =>{
    try{
        const songs = await Song.find({})
        //send the songs to the front end.....mongoose should automatically make it json format for us
        res.send(songs)
        console.log(songs)
    }
    catch (err){
        console.log(err)

    }
})

//if we want to grab a single song, I can use query parameters for that
//remember we have the ability to grab query parameter or router parameters from the url
//which one you use is kind of up to you, but we are going to use a query parameter for this, especially since we want to pass it to the other page

router.get("/songs/:id", async(req,res) =>{
    try{
        const song = await Song.findById(req.params.id)
        res.json(song)
    }
    catch(err){
        res.status(400).send(err)
    }
})

// Add a new song to the database
router.post("/songs", async function(req, res) {
    //try and catch..its like if an else but catches errors when they occur and can pass it to the catch statement
   try {
      const song = new Song(req.body);
      //save the song the db after we get it from the form/flashpost request
      await song.save();
      //we can log out and send a response that it worked
      res.status(201).json(song);
   }
   catch (err) {
    //err is automatically passed to catch if there is an error..this is native to js and express
    //send a 400 code which means error to the front end with a response if it did not work
      res.status(400).send(err.message);
   }
});

//delete a song requires an id so we will have to pass that to the router
router.delete("/delete/:id", async(req,res) =>{
    //first we need to find the song to then delete
    //mongodb has a deleteOne method we can use to do both can of like updateOne
    try{
        const result = await Song.deleteOne({_id: req.params.id})
        if (result.deletedCount === 0){
            res.sendStatus(400)
        }
        else{
            res.sendStatus(204)
        }
    }
    catch(err){
        res.status(400).send(err)

    }

})

//updating a song or editing a song when need to use the put http method so that it updates
//updating requires us first grabbing a song with an id, and then updating that song
router.put("/songs/:id", async(req,res) =>{
    //first we need to find and update the song from the front end
    //we can do this by passing ids and then putting the information in the form to pre-fill it out
    //and then grab that new form data and send it to this route
    try{
        const song = req.body
        //updateOne method in mongodb that finds and updates a single document / object
        await Song.updateOne({_id: req.params.id}, song)
        res.sendStatus(204)
    }
    catch(err){
        res.status(400).send(err)

    }
})


//we are going to attach /api to our url
app.use("/api",router)



//listen for our requests

const PORT = process.env.PORT || 3000

app.listen(PORT, () =>{
    console.log("Listening")
})