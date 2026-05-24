import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  username: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    trim: true,
    default: ''
  },
  avatar: {
    type: String,
    default: ''
  },
  title: {
    type: String,
    trim: true,
    default: 'Software Developer'
  },
  bio: {
    type: String,
    trim: true,
    default: ''
  },
  location: {
    type: String,
    trim: true,
    default: ''
  },
  website: {
    type: String,
    trim: true,
    default: ''
  },
  socialLinks: {
    github: { type: String, default: '' },
    twitter: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    portfolio: { type: String, default: '' }
  },
  skills: [
    {
      name: { type: String, required: true },
      level: { type: String, enum: ['Beginner', 'Intermediate', 'Expert'], default: 'Intermediate' }
    }
  ],
  integrations: {
    github: {
      username: { type: String, default: '' },
      connected: { type: Boolean, default: false },
      lastSynced: { type: Date }
    },
    leetcode: {
      username: { type: String, default: '' },
      connected: { type: Boolean, default: false },
      lastSynced: { type: Date }
    },
    codeforces: {
      username: { type: String, default: '' },
      connected: { type: Boolean, default: false },
      lastSynced: { type: Date }
    }
  },
  metrics: {
    github: {
      publicRepos: { type: Number, default: 0 },
      followers: { type: Number, default: 0 },
      stars: { type: Number, default: 0 },
      languages: { type: [mongoose.Schema.Types.Mixed], default: [] },
      repos: { type: [mongoose.Schema.Types.Mixed], default: [] },
      commitsCount: { type: Number, default: 0 }
    },
    leetcode: {
      totalSolved: { type: Number, default: 0 },
      easySolved: { type: Number, default: 0 },
      mediumSolved: { type: Number, default: 0 },
      hardSolved: { type: Number, default: 0 },
      ranking: { type: Number, default: 0 },
      points: { type: Number, default: 0 }
    },
    codeforces: {
      rating: { type: Number, default: 0 },
      maxRating: { type: Number, default: 0 },
      rank: { type: String, default: 'Unrated' },
      maxRank: { type: String, default: 'Unrated' },
      contestsCount: { type: Number, default: 0 }
    }
  },
  devScore: {
    type: Number,
    default: 0
  },
  streak: {
    current: { type: Number, default: 0 },
    max: { type: Number, default: 0 },
    lastActiveDate: { type: Date }
  },
  badges: {
    type: [String],
    default: []
  },
  activityHistory: {
    type: [mongoose.Schema.Types.Mixed],
    default: []
  }
}, {
  timestamps: true
});

const Profile = mongoose.model('Profile', profileSchema);
export default Profile;
