const { Router } = require('express')
const { authenticate } = require('../middleware/auth')
const { anyAdmin } = require('../middleware/role')
const asyncHandler = require('../middleware/asyncHandler')
const roomController = require('../controllers/roomController')
const router = Router()

router.use(authenticate, anyAdmin)
router.get('/', asyncHandler(roomController.listRooms))
router.get('/:id', asyncHandler(roomController.getRoomById))
router.post('/', asyncHandler(roomController.createRoom))
router.put('/:id', asyncHandler(roomController.updateRoom))
router.delete('/:id', asyncHandler(roomController.deleteRoom))

module.exports = router