import React from 'react';
import { Linkedin, Twitter } from 'lucide-react'; 

const leaders = [
  {
    name: "Sarah Chen",
    role: "CEO",
    bio: "Visionary leadership guiding our global growth and strategy.",
    image: "https://media.istockphoto.com/id/2180847233/photo/back-view-of-southeast-asian-muslim-man-wearing-white-muslim-clothes-with-hand-gesture.webp?a=1&b=1&s=612x612&w=0&k=20&c=al-yDdA74kElQiLXZ7n3MKvpL--LXjqorkUPAP_ukB4=",
  },
  {
    name: "Mark Peterson",
    role: "CFO",
    bio: "Expert financial steward ensuring fiscal responsibility and long-term stability.",
    image: "https://media.istockphoto.com/id/2180847233/photo/back-view-of-southeast-asian-muslim-man-wearing-white-muslim-clothes-with-hand-gesture.webp?a=1&b=1&s=612x612&w=0&k=20&c=al-yDdA74kElQiLXZ7n3MKvpL--LXjqorkUPAP_ukB4=",
  },
  {
    name: "Anya Sharma",
    role: "CTO",
    bio: "Driving technological innovation and building cutting-edge solutions.",
    image: "https://media.istockphoto.com/id/2180847233/photo/back-view-of-southeast-asian-muslim-man-wearing-white-muslim-clothes-with-hand-gesture.webp?a=1&b=1&s=612x612&w=0&k=20&c=al-yDdA74kElQiLXZ7n3MKvpL--LXjqorkUPAP_ukB4=",
  },
  {

    name: "David Rodriguez",
    role: "Head of Sales",
    bio: "Leading sales teams to achieve aggressive market expansion and customer satisfaction.",
    image: "https://media.istockphoto.com/id/2180847233/photo/back-view-of-southeast-asian-muslim-man-wearing-white-muslim-clothes-with-hand-gesture.webp?a=1&b=1&s=612x612&w=0&k=20&c=al-yDdA74kElQiLXZ7n3MKvpL--LXjqorkUPAP_ukB4=",
  },
  {
    name: "Michelle Lee",
    role: "Head of People & Culture",
    bio: "Fostering a positive, inclusive workplace environment for all employees.",
    image: "https://media.istockphoto.com/id/2180847233/photo/back-view-of-southeast-asian-muslim-man-wearing-white-muslim-clothes-with-hand-gesture.webp?a=1&b=1&s=612x612&w=0&k=20&c=al-yDdA74kElQiLXZ7n3MKvpL--LXjqorkUPAP_ukB4=",
  },
  {
    name: "Muhammad Mahdi",
    role: "Minister Glory",
    bio: "aggressive market expansion and customer aggressive market expansion and customer",
    image: "https://media.istockphoto.com/id/2180847233/photo/back-view-of-southeast-asian-muslim-man-wearing-white-muslim-clothes-with-hand-gesture.webp?a=1&b=1&s=612x612&w=0&k=20&c=al-yDdA74kElQiLXZ7n3MKvpL--LXjqorkUPAP_ukB4=",
  }
];

const Aboutleader = () => {
  return (
    <section className="bg-slate-50 py-16 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 tracking-tight uppercase mb-4">
            Meet Our Leadership
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A dedicated group guiding our vision and driving success. Each member brings unique expertise to our mission.
          </p>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {leaders.map((leader, index) => (
            <div 
              key={index} 
              className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border-l-4 border-transparent hover:border-blue-600 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex flex-col items-start gap-4">
                  <img 
                    src={leader.image} 
                    alt={leader.name} 
                    className="w-full h-64 object-cover rounded-lg grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="w-full">
                    <h3 className="text-2xl font-bold text-slate-900">{leader.name}</h3>
                    <p className="text-blue-600 font-semibold mb-3">{leader.role}</p>
                    <p className="text-slate-600 text-sm leading-relaxed mb-6">
                      {leader.bio}
                    </p>
                    <div className="flex gap-4 text-slate-400 group-hover:text-slate-600">
                      <Linkedin className="w-5 h-5 cursor-pointer hover:text-blue-700 transition-colors" />
                      <Twitter className="w-5 h-5 cursor-pointer hover:text-sky-500 transition-colors" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        
        <div className="mt-16 text-center">
          <button className="bg-slate-900 text-white px-8 py-3 rounded-xl transition-discrete duration-300 ease-in-out font-medium hover:bg-green-300 transition-colors ">
            VIEW ALL TEAM MEMBERS
          </button>
        </div>
      </div>
    </section>
  );
};

export default Aboutleader;