import { useEffect, useState } from 'react';
import { postsAPI, settingsAPI } from '../services/api';
import type { Post } from '../types';
import HeroSection from '../components/Home/HeroSection';
import PrincipalSection from '../components/Home/PrincipalSection';
import StatsSection from '../components/Home/StatsSection';
import NewsSection from '../components/Home/NewsSection';
import AchievementsSection from '../components/Home/AchievementsSection';
import FacilitiesSection from '../components/Home/FacilitiesSection';
import CTASection from '../components/CTASection';
import ExtracurricularSection from '../components/Home/ExtracurricularSection';

const HomePage = () => {

  const [posts, setPosts] = useState<Post[]>([]);
  const [settings, setSettings] = useState<any | null>(null);

  useEffect(() => {

    const loadData = async () => {
      try {

        const [postsRes, settingsRes] = await Promise.all([
          postsAPI.getAll(),
          settingsAPI.get(),
        ]);

        setPosts(postsRes.data || []);
        setSettings(settingsRes.data);

      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    loadData();

  }, []);

  const prestasiCount = posts.filter(
    (p: any) => p.category?.name?.toLowerCase() === "prestasi"
  ).length;

  if (!settings)
    return <div className="flex items-center justify-center h-screen">Loading...</div>;

  return (
    <div>

      <HeroSection />

      <PrincipalSection settings={settings} />

      <StatsSection />

      <ExtracurricularSection />

      <NewsSection posts={posts} />

      <AchievementsSection posts={posts} />

      <FacilitiesSection />

      <CTASection />

    </div>
  );

};

export default HomePage;