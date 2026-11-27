import Module from '../models/Module.model.js';

// GET /api/records
export const getRecords = async (req, res, next) => {
  try {
    const { search = '', status = 'All' } = req.query;
    const query = {
      createdBy: req.user._id,
    };

    if (status && status !== 'All') {
      query.status = status;
    }

    if (search.trim()) {
      query.$or = [
        { clientName: { $regex: search.trim(), $options: 'i' } },
        { workflowType: { $regex: search.trim(), $options: 'i' } },
        { owner: { $regex: search.trim(), $options: 'i' } },
      ];
    }

    const records = await Module.find(query).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: records });
  } catch (error) {
    next(error);
  }
};

// POST /api/records
export const createRecord = async (req, res, next) => {
  try {
    const { clientName, workflowType, amount, status } = req.body;

    if (!clientName || !clientName.trim() || amount === undefined || amount === '') {
      return res.status(400).json({
        success: false,
        message: 'Client name and amount are required',
      });
    }

    const record = await Module.create({
      clientName: clientName.trim(),
      workflowType: workflowType || 'CRM Lead',
      amount: Number(amount),
      status: status || 'New',
      owner: req.user.name,
      createdBy: req.user._id,
    });

    res.status(201).json({ success: true, data: record });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/records/:id
export const updateRecordStatus = async (req, res, next) => {
  try {
    const existing = await Module.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Record not found' });
    }

    const isOwner = existing.createdBy?.toString() === req.user._id?.toString();
    if (!isOwner) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this record',
      });
    }

    const { status, amount, clientName, workflowType } = req.body;
    if (status) existing.status = status;
    if (amount !== undefined) existing.amount = Number(amount);
    if (clientName) existing.clientName = clientName.trim();
    if (workflowType) existing.workflowType = workflowType;

    const updated = await existing.save();
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/records/:id
export const deleteRecord = async (req, res, next) => {
  try {
    const existing = await Module.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Record not found' });
    }

    const isOwner = existing.createdBy?.toString() === req.user._id?.toString();
    if (!isOwner) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this record',
      });
    }

    await existing.deleteOne();
    res.status(200).json({ success: true, message: 'Record deleted' });
  } catch (error) {
    next(error);
  }
};