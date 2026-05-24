import express from 'express';
import Profile from '../models/profileModel.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get all profiles (with search & sorting)
router.get('/', async (req, res) => {
  try {
    const { search, skill, sort } = req.query;
    let query = {};

    // Filter by search string (username, name, title, bio, location)
    if (search) {
      const searchRegex = new RegExp(search, 'i');
      query.$or = [
        { name: searchRegex },
        { username: searchRegex },
        { title: searchRegex },
        { bio: searchRegex },
        { location: searchRegex }
      ];
    }

    // Filter by skill tag
    if (skill) {
      query['skills.name'] = new RegExp(skill, 'i');
    }

    let sortOption = { devScore: -1 }; // default sorting: highest score first
    if (sort === 'newest') {
      sortOption = { createdAt: -1 };
    } else if (sort === 'streak') {
      sortOption = { 'streak.current': -1 };
    }

    const profiles = await Profile.find(query).sort(sortOption);
    res.json(profiles);
  } catch (error) {
    console.error('Error fetching profiles:', error);
    res.status(500).json({ message: 'Failed to query profiles database' });
  }
});

// Get a single profile by username (Public Route)
router.get('/user/:username', async (req, res) => {
  try {
    const profile = await Profile.findOne({ username: req.params.username.toLowerCase() });
    if (!profile) {
      return res.status(404).json({ message: 'Developer profile not found' });
    }
    res.json(profile);
  } catch (error) {
    console.error('Error fetching public profile:', error);
    res.status(500).json({ message: 'Failed to retrieve developer profile' });
  }
});

// Update current developer's profile details
router.put('/', protect, async (req, res) => {
  const { name, avatar, title, bio, location, website, skills, socialLinks } = req.body;
  try {
    let profile = await Profile.findOne({ user: req.user._id });
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    // Update settings fields
    profile.name = name !== undefined ? name : profile.name;
    profile.avatar = avatar !== undefined ? avatar : profile.avatar;
    profile.title = title !== undefined ? title : profile.title;
    profile.bio = bio !== undefined ? bio : profile.bio;
    profile.location = location !== undefined ? location : profile.location;
    profile.website = website !== undefined ? website : profile.website;
    profile.skills = skills !== undefined ? skills : profile.skills;
    profile.socialLinks = socialLinks !== undefined ? socialLinks : profile.socialLinks;

    // Save profile and recalculate any basic stats if needed
    const updatedProfile = await profile.save();
    res.json(updatedProfile);
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ message: 'Failed to update profile settings' });
  }
});

export default router;
