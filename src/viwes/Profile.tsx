import UserProfileHeader from "../component/UserProfileHeader";
import ProfileInformation from "../component/ProfileInformation";
import PlatformSettings from "../component/PlateForm";
import Profileproject from "../component/ProfileProject";
import Conversations from "../component/Conversation";

const Profile = () => {
  return (
    <section className=" grid grid-cols-3  md:gap-[.75vw] gap-2 relative">
      <img src="sky.png" alt="" className="w-full absolute md:block hidden" />
      <UserProfileHeader
        userEmail="jonson@gmail.com"
        userName="Mark Jonson"
        avatarUrl="mark.png"
      />
      <PlatformSettings />

      <ProfileInformation />
      <Conversations />
      <Profileproject />
    </section>
  );
};

export default Profile;
