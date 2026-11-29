const express = require("express");
const checkLogin = require("../src/checkLogin");

const router = express.Router();

router.use(checkLogin.isLogin);

const {
    myGallery,
    myGalleryEdit,
    myGalleryUpdate} = require("../controllers/galleryControllers");

router.route("/").get(myGallery);

router.route("/edit/:id")
    .get(myGalleryEdit)
    .post(myGalleryUpdate);

module.exports = router;
