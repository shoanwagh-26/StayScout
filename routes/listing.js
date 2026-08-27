const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError= require("../utils/ExpressError.js");
const {isLoggedIn, isOwner}= require("../middleware.js");


const listingController = require("../controllers/listings.js")
const multer=require("multer");
const {storage} =require("../cloudConfig.js");
const upload= multer({storage});


router.route("/")
    .get( wrapAsync(listingController.index))                                       //Index Route
    .post(
        isLoggedIn, 
        upload.single('listing[image]'),
        wrapAsync(listingController.createListing)                                 //Create Route
    );

//New Route
router.get("/new", isLoggedIn , listingController.renderNewForm);


router.route("/:id")
    .get( wrapAsync(listingController.showListing))                              //Show Route
    .put(                                                                        //Update Route
        isLoggedIn, 
        isOwner, 
        upload.single('listing[image]'), 
        wrapAsync(listingController.updateListing)
    )     
    .delete(isLoggedIn,isOwner, wrapAsync(listingController.destroyListing)     //DELETE Route
);   
//Edit Route
router.get( "/:id/edit",isLoggedIn , isOwner, wrapAsync(listingController.renderEditForm));


module.exports = router;