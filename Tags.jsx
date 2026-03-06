import React from "react";
import "./Tags.css";


import {
FaLeaf,
FaPassport,
FaUtensils,
FaBed,
FaShip,
FaBookOpen,
FaStar,
FaHeart,
FaUsers,
FaUserFriends,
FaUser,
FaFlag,
FaGlobe,
FaFileAlt,
FaUmbrellaBeach,
FaLightbulb,
FaMountain,
FaHiking,
FaCampground,
FaWater,
FaCalendarAlt,
FaTree,
FaGem,
FaMagic,
FaSun,
FaPaw,
FaMap,
FaLandmark,
FaTheaterMasks,
FaCity
} from "react-icons/fa";

const tags = [

{ icon:<FaLeaf/>, text:"Season Stories", bg:"#efd2d2", color:"#9e2a2a" },
{ icon:<FaPassport/>, text:"VISA-Free", bg:"#ecdcc4", color:"#7a5c23" },
{ icon:<FaUtensils/>, text:"Culinary", bg:"#ead6be", color:"#7b4a00" },
{ icon:<FaBed/>, text:"Unique Stays", bg:"#cfe7d8", color:"#206040" },
{ icon:<FaShip/>, text:"Cruises", bg:"#cfe5e3", color:"#1b6a6a" },
{ icon:<FaBookOpen/>, text:"Travel Stories", bg:"#cfdde8", color:"#2b5573" },
{ icon:<FaStar/>, text:"Attractions", bg:"#d7d9ea", color:"#3f4aa3" },

{ icon:<FaHeart/>, text:"Honeymoon – India", bg:"#dcd5f0", color:"#5b44b2" },
{ icon:<FaHeart/>, text:"Romantic Escapes", bg:"#f0cfd7", color:"#a02e4c" },
{ icon:<FaUsers/>, text:"Family Getaways", bg:"#f1d6d2", color:"#9c3a2e" },
{ icon:<FaUserFriends/>, text:"Friends Trip", bg:"#f0e0bf", color:"#7a5d15" },
{ icon:<FaUser/>, text:"Solo Travel", bg:"#f1dccf", color:"#9a4a2a" },
{ icon:<FaFlag/>, text:"India 2026", bg:"#d6eddc", color:"#2b7a49" },

{ icon:<FaGlobe/>, text:"International Monthly Getaways", bg:"#efe0be", color:"#7a5a15" },
{ icon:<FaCalendarAlt/>, text:"India Monthly Getaways", bg:"#d2e9d6", color:"#256b3a" },

{ icon:<FaGlobe/>, text:"Honeymoon – Global", bg:"#d4e5ec", color:"#2e6075" },
{ icon:<FaFileAlt/>, text:"VISA Process", bg:"#f0d6da", color:"#9a2f48" },
{ icon:<FaUmbrellaBeach/>, text:"Islands", bg:"#d3dfec", color:"#365b8a" },
{ icon:<FaLightbulb/>, text:"Travel Tips & Essential", bg:"#efe1cd", color:"#8a5a2c" },

{ icon:<FaMountain/>, text:"Adventure", bg:"#e0d6f0", color:"#5a39a5" },
{ icon:<FaMountain/>, text:"Hill Station", bg:"#d6e9de", color:"#2c7a4d" },
{ icon:<FaHiking/>, text:"Trekking", bg:"#e2f0d4", color:"#4a7c1a" },
{ icon:<FaCampground/>, text:"Camping", bg:"#f1dfc9", color:"#8a4e1a" },
{ icon:<FaWater/>, text:"Beaches", bg:"#f3dfc4", color:"#9c5d1f" },

{ icon:<FaCalendarAlt/>, text:"Weekend", bg:"#d3e0ef", color:"#2b4f86" },
{ icon:<FaTree/>, text:"Themeparks", bg:"#e1ecd3", color:"#507b1a" },
{ icon:<FaGem/>, text:"Hidden Gems", bg:"#eadcf0", color:"#6a3a8c" },
{ icon:<FaMagic/>, text:"Fantasy", bg:"#f2dfd2", color:"#a14a1d" },
{ icon:<FaSun/>, text:"Deserts", bg:"#f0e4c8", color:"#8a6b21" },

{ icon:<FaLeaf/>, text:"Nature", bg:"#d8efe2", color:"#1e7a52" },
{ icon:<FaTree/>, text:"Parks", bg:"#d9ddef", color:"#3d4c9a" },
{ icon:<FaLandmark/>, text:"Wonders", bg:"#d7d8f1", color:"#4043a1" },
{ icon:<FaTheaterMasks/>, text:"Festivals", bg:"#e6d6f0", color:"#7a3e94" },

{ icon:<FaCity/>, text:"City Escapes", bg:"#d6eee3", color:"#207a5c" },
// { icon:<FaWaterfall/>, text:"Waterfalls", bg:"#efd3d7", color:"#a23542" },
{ icon:<FaPaw/>, text:"Wildlife", bg:"#d6efe7", color:"#1f7a65" }

];

export default function Tags(){

return(

<div className="tags-container">

{tags.map((tag,i)=>(
<div
key={i}
className="tag-pill"
style={{background:tag.bg,color:tag.color}}
>
<span className="tag-icon">{tag.icon}</span>
{tag.text}
</div>
))}

</div>

)

}