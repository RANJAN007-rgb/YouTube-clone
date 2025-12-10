// backend/seed/seed_categories.js
import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "../models/User.js";
import Channel from "../models/Channel.js";
import Video from "../models/Video.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/youtube_clone";

const videosToCreate = [

  {
    videoId: "vid_ani_01",
    title: "Big Buck Bunny",
    thumbnailUrl: "https://peach.blender.org/wp-content/uploads/poster_bunny_big.jpg",
    videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    description: "An animated short film by Blender Foundation.",
    category: "Animation",
    views: 12000
  },
  {
    videoId: "vid_movie_01",
    title: "Elephant’s Dream - Open Movie",
    thumbnailUrl: "https://i.ytimg.com/vi/cV7niogZunE/maxresdefault.jpg",
    videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    description:
      "Song : Raja Raja Kareja Mein Samaja\nAlbum : Raja Kareja Mein Samaja\nArtist : Radhe Shyam Rasia\nSinger : Radhe Shyam Rasia\nMusic Director : Sohan Lal, Dinesh Kumar\nLyricist : Vinay Bihari, Shailesh Sagar, Parmeshwar Premi\nMusic Label : T-Series",
    category: "Movies",
    views: 8500
  },
  {
    videoId: "vid_sm_01",
    title: "For Bigger Blazes",
    thumbnailUrl: "https://i2-prod.chroniclelive.co.uk/incoming/article15238540.ece/ALTERNATES/s615/0_blazeJPG.jpg",
    videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    description:
      "Song : Raja Raja Kareja Mein Samaja\nAlbum : Raja Kareja Mein Samaja\nArtist : Radhe Shyam Rasia\nSinger : Radhe Shyam Rasia\nMusic Director : Sohan Lal, Dinesh Kumar\nLyricist : Vinay Bihari, Shailesh Sagar, Parmeshwar Premi\nMusic Label : T-Series",
    category: "Smart",
    views: 4300
  },
  {
    videoId: "vid_music_01",
    title: "Top Chill Music Mix 1 Hour",
    thumbnailUrl: "https://i.ytimg.com/vi/dP5AAuwab4E/maxresdefault.jpg",
    videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
    description: "Relaxing chill beats and lo-fi music.",
    category: "Music",
    views: 24000
  },
  {
    videoId: "vid_it_01",
    title: "Information Technology Career Guide",
    thumbnailUrl: "https://tse1.mm.bing.net/th/id/OIP.nT5Gc0S-BbhoQL2cO-8c1gHaFn?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
    videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    description: "How to start a career in IT and what skills to learn.",
    category: "Information Technology",
    views: 6700
  },
  {
    videoId: "vid_gaming_01",
    title: "Epic Gameplay Highlights",
    thumbnailUrl: "https://i.ytimg.com/vi/LtQUJMBH8uE/maxresdefault.jpg",
    videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    description: "Gameplay highlights compilation.",
    category: "Gaming",
    views: 19000
  },
  {
    videoId: "vid_live_01",
    title: "Live Tech Q&A Recording",
    thumbnailUrl: "https://img.freepik.com/premium-photo/photo-live-qa-design-with-glitch-effect-retro-futuristic-style-content-creator-stream_655090-1498689.jpg?w=996",
    videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
    description: "Recorded developer Q&A stream.",
    category: "Live",
    views: 3100
  },
  {
    videoId: "vid_trend_01",
    title: "Trending Viral Challenge Recap",
    thumbnailUrl: "https://i.ytimg.com/vi/QwZT7T-TXT0/maxresdefault.jpg",
    videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    description: "Catch up on the latest viral challenge.",
    category: "Trending",
    views: 78000
  },
  {
    videoId: "vid_recent_01",
    title: "Recently Uploaded: New Project Build",
    thumbnailUrl: "https://i.ytimg.com/vi/Oa9aWdcCC4o/maxresdefault.jpg",
    videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    description: "A brand new project walkthrough just uploaded.",
    category: "Recently uploaded",
    views: 150
  }
];


async function run() {
  try {
    console.log("Connecting to MongoDB...", MONGO_URI);
    await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log("Connected.");

    // create or find a user
    let user = await User.findOne({ email: "john@example.com" });
    if (!user) {
      user = await User.create({
        username: "JohnDoe",
        email: "john@example.com",
        password: "password123",
        avatar: "https://i.pravatar.cc/150?img=1"
      });
      console.log("Created sample user:", user.email);
    } else {
      console.log("Found user:", user.email);
    }

    // create or find a channel
    let channel = await Channel.findOne({ owner: user._id });
    if (!channel) {
      channel = await Channel.create({
        channelName: "Code with John",
        owner: user._id,
        description: "Sample channel created by seed script",
        channelBanner: "",
        subscribers: 0
      });
      user.channels = user.channels || [];
      user.channels.push(channel._id);
      await user.save();
      console.log("Created sample channel:", channel.channelName);
    } else {
      console.log("Found channel:", channel.channelName);
    }

    // Remove only those sample videos if they already exist (to avoid duplicates)
    const videoIds = videosToCreate.map(v => v.videoId);
    await Video.deleteMany({ videoId: { $in: videoIds } });

    // create videos
    for (const v of videosToCreate) {
      const videoDoc = new Video({
        ...v,
        uploader: user._id,
        channel: channel._id,
        uploadDate: new Date()
      });
      await videoDoc.save();
      // add to channel
      channel.videos = channel.videos || [];
      channel.videos.push(videoDoc._id);
      console.log("Inserted video:", v.title, "category:", v.category);
    }

    await channel.save();

    console.log("All category videos seeded successfully.");
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

run();

