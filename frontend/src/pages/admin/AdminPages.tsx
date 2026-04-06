import AdminPosts from "../../components/Admin/AdminPosts";
import AdminEditPost from "../../components/Admin/AdminEditPost";
import AdminFacilities from "../../components/Admin/AdminFacilities";
import AdminAchievements from "../../components/Admin/AdminAchievements";
import AdminSettings from "../../components/Admin/AdminSettings";

/* ================================
   ADMIN PAGE
================================ */
const AdminPages = () => {
  return (
    <div className="space-y-10">

      <AdminPosts />

      <AdminEditPost />

      <AdminAchievements />

      <AdminFacilities />

      <AdminSettings />

    </div>
  );
};

export default AdminPages;
