import express from 'express';
import {
  getRecords,
  createRecord,
  updateRecordStatus,
  deleteRecord,
} from '../controllers/module.controller.js';
import { protect } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.use(protect);

router.route('/').get(getRecords).post(createRecord);
router.route('/:id').patch(updateRecordStatus).delete(deleteRecord);

export default router;