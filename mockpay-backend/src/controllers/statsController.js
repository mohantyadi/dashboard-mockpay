const Transaction = require('../models/Transaction');

// @desc    Get dashboard statistics
// @route   GET /api/stats
// @access  Public
exports.getStats = async (req, res, next) => {
  try {
    // Get total revenue
    const revenueData = await Transaction.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    const totalRevenue = revenueData[0]?.total || 0;

    // Get transaction count
    const totalTransactions = await Transaction.countDocuments();
    const completedTransactions = await Transaction.countDocuments({ status: 'completed' });
    const pendingTransactions = await Transaction.countDocuments({ status: 'pending' });
    const failedTransactions = await Transaction.countDocuments({ status: 'failed' });

    // Calculate success rate
    const successRate = totalTransactions > 0 
      ? ((completedTransactions / totalTransactions) * 100).toFixed(1)
      : 0;

    // Mock active users (you can implement real logic)
    const activeUsers = 892;

    // Mock changes (you can calculate real changes from previous period)
    const stats = {
      totalRevenue: parseFloat(totalRevenue.toFixed(2)),
      revenueChange: 12.5,
      transactions: totalTransactions,
      transactionsChange: 8.2,
      activeUsers: activeUsers,
      usersChange: -3.1,
      successRate: parseFloat(successRate),
      successChange: 0.8
    };

    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get chart data
// @route   GET /api/stats/chart-data
// @access  Public
exports.getChartData = async (req, res, next) => {
  try {
    const { range = '7d' } = req.query;
    
    let days = 7;
    if (range === '30d') days = 30;
    if (range === '90d') days = 90;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const chartData = await Transaction.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate },
          status: 'completed'
        }
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          amount: { $sum: '$amount' }
        }
      },
      { $sort: { _id: 1 } },
      {
        $project: {
          _id: 0,
          day: '$_id',
          amount: 1
        }
      }
    ]);

    // If no data, return mock data
    if (chartData.length === 0) {
      const mockData = [
        { day: 'Mon', amount: 4200 },
        { day: 'Tue', amount: 5800 },
        { day: 'Wed', amount: 4900 },
        { day: 'Thu', amount: 7200 },
        { day: 'Fri', amount: 8900 },
        { day: 'Sat', amount: 6400 },
        { day: 'Sun', amount: 5200 }
      ];
      return res.status(200).json({
        success: true,
        data: mockData
      });
    }

    res.status(200).json({
      success: true,
      data: chartData
    });
  } catch (error) {
    next(error);
  }
};