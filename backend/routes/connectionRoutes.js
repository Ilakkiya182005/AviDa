const express = require('express');
const connectionRoutes = express.Router();
const connectionController = require('../controllers/connectionController');
const {userAuth,isVolunteerUser,isDisabledUser}=require('../middlewares/auth');

// Send a connection request
connectionRoutes.post("/send/:volunteerId", userAuth, isDisabledUser,connectionController.sendConnectionRequest);
connectionRoutes.get('/requests/:volunteerUserId', userAuth,isVolunteerUser,connectionController.getPendingRequestsForVolunteer);
connectionRoutes.get("/accepted-requests/:volunteerId", userAuth, connectionController.getAcceptedRequests);
connectionRoutes.post('/respond/:requestId',userAuth, connectionController.respondToConnectionRequest);

connectionRoutes.get('/disabled-requests/:disabledUserId', userAuth, connectionController.getRequestsForDisabledUser);
//connectionRoutes.get("/volunteer-requests/:volunteerUserId", userAuth, connectionController.getRequestsForVolunteer);
module.exports = connectionRoutes;