import { useState } from 'react';
import { Heart, Mail, Phone, MapPin, Send } from 'lucide-react';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitted(false);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-pink-600 fill-pink-600" />
            <h1 className="text-2xl font-bold text-gray-900">Cancer Awareness & Support</h1>
          </div>
          <nav className="hidden md:flex gap-6">
            <a href="#home" className="text-gray-600 hover:text-pink-600 transition-colors">Home</a>
            <a href="#about" className="text-gray-600 hover:text-pink-600 transition-colors">About</a>
            <a href="#contact" className="text-gray-600 hover:text-pink-600 transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      <section id="home" className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-600/90 to-rose-500/90 z-10"></div>
        <img
          src="https://images.pexels.com/photos/339620/pexels-photo-339620.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Support and hope"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-4xl">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">Together We Fight,<br />Together We Hope</h2>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed">Join us in raising awareness and supporting those affected by cancer. Every action, every voice, and every moment of compassion makes a difference.</p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-white text-pink-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-pink-50 transition-all transform hover:scale-105 shadow-lg"
            >
              Get Involved
              <Heart className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <div className="w-24 h-1 bg-pink-600 mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Heart className="w-8 h-8 text-pink-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4 text-center">Raise Awareness</h4>
              <p className="text-gray-600 leading-relaxed text-center">Educating communities about prevention, early detection, and the importance of regular screenings to save lives.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Heart className="w-8 h-8 text-pink-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4 text-center">Provide Support</h4>
              <p className="text-gray-600 leading-relaxed text-center">Offering emotional, financial, and practical support to patients and families throughout their journey.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Heart className="w-8 h-8 text-pink-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4 text-center">Foster Hope</h4>
              <p className="text-gray-600 leading-relaxed text-center">Building a community of survivors, caregivers, and advocates who inspire hope and resilience.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-4 bg-gradient-to-b from-white to-pink-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h3>
            <div className="w-24 h-1 bg-pink-600 mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg">Have questions or want to get involved? We'd love to hear from you.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-600 focus:border-transparent transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-600 focus:border-transparent transition-all"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-600 focus:border-transparent transition-all resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitted}
                  className="w-full bg-pink-600 text-white py-4 rounded-lg font-semibold hover:bg-pink-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                >
                  {isSubmitted ? (
                    <span>Message Sent!</span>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-pink-600" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-1">Email</h5>
                    <p className="text-gray-600">support@cancerawareness.org</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-pink-600" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-1">Phone</h5>
                    <p className="text-gray-600">123456789</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-pink-600" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-1">Address</h5>
                    <p className="text-gray-600">XYZ<br />City, State 12345</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-6 h-6 text-pink-600 fill-pink-600" />
            <span className="text-xl font-bold">Cancer Awareness & Support</span>
          </div>
          <p className="text-gray-400 mb-4">Together we can make a difference in the fight against cancer.</p>
          <p className="text-gray-500 text-sm">&copy; 2025 Cancer Awareness & Support. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
