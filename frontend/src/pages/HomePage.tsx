import { useEffect, useState } from 'react';
import { postsAPI, achievementsAPI, settingsAPI } from '../services/api';
import type { Post, Achievement } from '../types';
import HeroSection from '../components/Home/HeroSection';
import PrincipalSection from '../components/Home/PrincipalSection';
import StatsSection from '../components/Home/StatsSection';
import NewsSection from '../components/Home/NewsSection';
import AchievementsSection from '../components/Home/AchievementsSection';
import FacilitiesSection from '../components/Home/FacilitiesSection';
import CTASection from '../components/CTASection';

const HomePage = () => {

  const [posts, setPosts] = useState<Post[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [settings, setSettings] = useState<any | null>(null);

  useEffect(() => {

    const loadData = async () => {

  try {

    const [postsRes, achievementsRes, settingsRes] = await Promise.all([
      postsAPI.getAll(),
      achievementsAPI.getAll(),
      settingsAPI.get(),
    ]);

    setPosts(postsRes.data || []);
    setAchievements(achievementsRes.data || []);
    setSettings(settingsRes.data);

  } catch (error) {

    console.error('Error loading data:', error);

  }

};

    loadData();

  }, []);

  if (!settings)
    return <div className="flex items-center justify-center h-screen">Loading...</div>;

  return (
    <div>

      <HeroSection />

      <PrincipalSection settings={settings} />

      <StatsSection achievementsCount={achievements.length} />

      <NewsSection posts={posts} />

      <AchievementsSection achievements={achievements} />

      <FacilitiesSection />

      <CTASection />

    </div>
  );

};

export default HomePage;