function validateRequiredFields(requiredFields) {
  return (req, res, next) => {
    const body = req.body || {};
    const missingFields = requiredFields.filter((field) => {
      const value = body[field];

      return value === undefined || value === null || String(value).trim() === '';
    });

    if (missingFields.length > 0) {
      return res.status(400).json({
        error: 'ValidationError',
        message: `Missing or empty fields: ${missingFields.join(', ')}`,
      });
    }

    return next();
  };
}

function validateIsoDate(fieldName) {
  return (req, res, next) => {
    const value = req.body?.[fieldName];
    const parsed = new Date(value);

    if (Number.isNaN(parsed.getTime())) {
      return res.status(400).json({
        error: 'ValidationError',
        message: `Field "${fieldName}" must be a valid date`,
      });
    }

    return next();
  };
}

module.exports = {
  validateRequiredFields,
  validateIsoDate,
};
