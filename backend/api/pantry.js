import express from 'express';

const router = express.Router();

// Get user pantry
router.get('/:wallet', async (req, res) => {
  try {
    const { wallet } = req.params;
    
    // This would typically query the blockchain
    // For now, return mock data structure
    res.json({
      success: true,
      wallet,
      pantry: [],
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Pantry fetch error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

export default router;
