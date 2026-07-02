const { Router } = require('express')
const { authenticate } = require('../middleware/auth')
const { anyAdmin } = require('../middleware/role')
const asyncHandler = require('../middleware/asyncHandler')
const roomController = require('../controllers/roomController')
const router = Router()

router.use(authenticate, anyAdmin)
router.get('/', asyncHandler(roomController.listBeds))
router.get('/vacant', asyncHandler((req, res, next) => {
  req.query.status = 'vacant'
  return roomController.listBeds(req, res, next)
}))
router.patch('/:id', asyncHandler(roomController.updateBed))
router.delete('/:id', asyncHandler(roomController.deleteBed))

module.exports = router