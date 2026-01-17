import { useState, useEffect } from 'react';
import { BookOpen, User, Moon, Sun, ArrowRight, Calendar, Search, Menu, X, Github, Twitter } from 'lucide-react';

// --- 模拟博客数据 ---
const BLOG_DATA = {
  profile: {
    name: "Alex 的数字花园",
    bio: "全栈开发者 / 设计爱好者 / 终身学习者。在这里分享代码、设计与生活的思考。",
    avatar: "https://api.dicebear.com/7.x/miniavs/svg?seed=Alex",
    social: {
      github: "https://github.com",
      twitter: "https://twitter.com"
    }
  },
  posts: [
    {
      id: 1,
      title: "如何从零开始构建一个 React 应用",
      excerpt: "React 是目前最流行的前端库之一。本文将带你深入了解 React 的核心概念，组件化思维以及 Hooks 的使用技巧...",
      content: `
        <h3>引言</h3>
        <p>React 改变了我们要构建用户界面的方式。从声明式编程到组件化架构，它让前端开发变得更加高效和可维护。</p>
        
        <h3>1. 组件化思维</h3>
        <p>在 React 中，一切皆组件。无论是按钮、导航栏还是整个页面，都可以拆分为独立的组件。这样做的好处是代码复用性极高。</p>
        
        <h3>2. Hooks 的魔力</h3>
        <p>useState 和 useEffect 是我们最常用的两个 Hook。它们让我们在函数组件中也能拥有状态管理和副作用处理的能力。</p>
        
        <pre class="bg-gray-100 dark:bg-gray-800 p-4 rounded-md my-4"><code>const [count, setCount] = useState(0);</code></pre>
        
        <h3>结语</h3>
        <p>掌握 React 需要时间，但一旦你理解了它的设计哲学，你会发现开发 Web 应用是一件非常享受的事情。</p>
      `,
      date: "2023-10-24",
      category: "技术",
      tags: ["React", "前端", "教程"],
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "极简主义生活指南：少即是多",
      excerpt: "在这个信息过载的时代，极简主义不仅仅是扔掉东西，更是一种审视内心、专注重要的生活方式...",
      content: `
        <h3>什么是极简主义？</h3>
        <p>极简主义不是苦行僧式的生活，而是去除生活中不必要的事物，以便我们可以专注于真正重要的事情。</p>
        
        <h3>数字极简</h3>
        <p>清理你的手机 App，关闭不必要的通知，整理你的电脑桌面。数字环境的整洁同样能带来内心的平静。</p>
        
        <h3>物质极简</h3>
        <p>只拥有你真正需要和喜爱的物品。每一次购买前，问问自己：我真的需要它吗？</p>
      `,
      date: "2023-11-05",
      category: "生活",
      tags: ["极简主义", "思考", "生活方式"],
      readTime: "3 min read"
    },
    {
      id: 3,
      title: "2024年 UI 设计趋势预测",
      excerpt: "从玻璃拟态到 Bento Grid 布局，设计趋势总是在轮回中创新。让我们看看明年可能会流行什么...",
      content: `
        <h3>1. Bento Grids (便当盒布局)</h3>
        <p>灵感来源于苹果的宣传图，这种模块化的网格布局非常适合展示丰富的内容，既整齐又富有层次感。</p>
        
        <h3>2. 更加大胆的排版</h3>
        <p>设计师们开始使用巨大的标题字体来占据主视觉，文字本身成为了设计的主体。</p>
        
        <h3>3. 微交互</h3>
        <p>细微的动画反馈能极大地提升用户体验。从按钮的悬停效果到加载动画，细节决定成败。</p>
      `,
      date: "2023-11-12",
      category: "设计",
      tags: ["UI/UX", "趋势", "设计"],
      readTime: "4 min read"
    }
  ]
};

// --- 组件部分 ---

const Header = ({ darkMode, setDarkMode, setView }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${darkMode ? 'bg-gray-900/80 border-gray-800' : 'bg-white/80 border-gray-200'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="font-bold text-xl cursor-pointer flex items-center gap-2"
          onClick={() => setView('home')}
        >
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
            A
          </div>
          <span className={darkMode ? 'text-white' : 'text-gray-900'}>Alex.Blog</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <NavBtn text="文章" icon={<BookOpen size={18} />} onClick={() => setView('home')} darkMode={darkMode} />
          <NavBtn text="关于" icon={<User size={18} />} onClick={() => setView('about')} darkMode={darkMode} />
          <a href={BLOG_DATA.profile.social.github} target="_blank" rel="noreferrer" className={`transition hover:text-blue-500 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            <Github size={20} />
          </a>
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full transition-colors ${darkMode ? 'hover:bg-gray-800 text-yellow-400' : 'hover:bg-gray-100 text-gray-600'}`}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-4">
           <button 
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full ${darkMode ? 'text-yellow-400' : 'text-gray-600'}`}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={darkMode ? 'text-white' : 'text-gray-900'}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {isMenuOpen && (
        <div className={`md:hidden absolute w-full px-4 py-4 border-b ${darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
          <div className="flex flex-col gap-4">
            <MobileNavBtn text="文章列表" icon={<BookOpen size={18} />} onClick={() => {setView('home'); setIsMenuOpen(false)}} darkMode={darkMode} />
            <MobileNavBtn text="关于我" icon={<User size={18} />} onClick={() => {setView('about'); setIsMenuOpen(false)}} darkMode={darkMode} />
          </div>
        </div>
      )}
    </header>
  );
};

const NavBtn = ({ text, icon, onClick, darkMode }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-2 text-sm font-medium transition-colors ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-black'}`}
  >
    {icon} {text}
  </button>
);

const MobileNavBtn = ({ text, icon, onClick, darkMode }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-3 p-2 rounded-lg w-full text-left font-medium ${darkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-600 hover:bg-gray-50'}`}
  >
    {icon} {text}
  </button>
);

const Hero = ({ darkMode }) => (
  <div className="py-12 md:py-20 text-center animate-fade-in">
    <img 
      src={BLOG_DATA.profile.avatar} 
      alt="Profile" 
      className="w-24 h-24 rounded-full mx-auto mb-6 border-4 border-white shadow-lg"
    />
    <h1 className={`text-4xl md:text-5xl font-bold mb-4 tracking-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
      {BLOG_DATA.profile.name}
    </h1>
    <p className={`text-lg md:text-xl max-w-2xl mx-auto leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
      {BLOG_DATA.profile.bio}
    </p>
  </div>
);

const PostCard = ({ post, onClick, darkMode }) => (
  <article 
    onClick={onClick}
    className={`group cursor-pointer rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border ${
      darkMode 
        ? 'bg-gray-800/50 border-gray-700 hover:border-gray-600 hover:bg-gray-800' 
        : 'bg-white border-gray-100 hover:border-blue-100 shadow-sm'
    }`}
  >
    <div className="flex items-center gap-2 mb-3">
      <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
        darkMode ? 'bg-blue-900/30 text-blue-300' : 'bg-blue-50 text-blue-600'
      }`}>
        {post.category}
      </span>
      <span className={`text-xs flex items-center gap-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
        <Calendar size={12} /> {post.date}
      </span>
    </div>
    
    <h2 className={`text-xl font-bold mb-3 transition-colors ${
      darkMode ? 'text-gray-100 group-hover:text-blue-400' : 'text-gray-900 group-hover:text-blue-600'
    }`}>
      {post.title}
    </h2>
    
    <p className={`text-sm mb-4 line-clamp-2 leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
      {post.excerpt}
    </p>
    
    <div className="flex items-center justify-between mt-auto">
      <div className="flex gap-2">
        {post.tags.map(tag => (
          <span key={tag} className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>#{tag}</span>
        ))}
      </div>
      <span className={`flex items-center gap-1 text-sm font-medium ${
        darkMode ? 'text-blue-400' : 'text-blue-600'
      }`}>
        阅读全文 <ArrowRight size={14} />
      </span>
    </div>
  </article>
);

const PostDetail = ({ post, onBack, darkMode }) => (
  <div className="animate-slide-up max-w-3xl mx-auto py-8">
    <button 
      onClick={onBack}
      className={`mb-8 flex items-center gap-2 text-sm font-medium transition-colors ${
        darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'
      }`}
    >
      <ArrowRight size={16} className="rotate-180" /> 返回列表
    </button>

    <header className="mb-8">
      <div className="flex items-center gap-3 mb-4">
        <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
          darkMode ? 'bg-blue-900/30 text-blue-300' : 'bg-blue-50 text-blue-600'
        }`}>
          {post.category}
        </span>
        <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          {post.date} · {post.readTime}
        </span>
      </div>
      <h1 className={`text-3xl md:text-4xl font-bold mb-6 leading-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
        {post.title}
      </h1>
    </header>

    {/* Content - Using dangerouslySetInnerHTML for simulation, in real app use a Markdown renderer */}
    <div 
      className={`prose prose-lg max-w-none ${darkMode ? 'prose-invert' : ''}`}
      dangerouslySetInnerHTML={{ __html: post.content }} 
    />

    <hr className={`my-12 ${darkMode ? 'border-gray-800' : 'border-gray-200'}`} />
    
    <div className="flex justify-center">
      <button 
        onClick={onBack}
        className={`px-6 py-2 rounded-full font-medium transition-colors ${
          darkMode 
            ? 'bg-gray-800 hover:bg-gray-700 text-white' 
            : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
        }`}
      >
        阅读更多文章
      </button>
    </div>
  </div>
);

const About = ({ darkMode }) => (
  <div className="max-w-2xl mx-auto py-12 animate-slide-up">
    <h2 className={`text-3xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-900'}`}>关于我</h2>
    <div className={`prose prose-lg ${darkMode ? 'prose-invert' : ''}`}>
      <p>你好！我是 Alex。</p>
      <p>
        我是一名热衷于创造数字产品的开发者。这个博客是我用来记录学习过程、分享技术见解以及偶尔发发牢骚的地方。
      </p>
      <p>
        我坚信<b>开放网络</b>的力量，也喜欢通过代码将有趣的想法变为现实。
      </p>
      <h3>我使用的技术栈</h3>
      <ul>
        <li>Frontend: React, Vue, Tailwind CSS</li>
        <li>Backend: Node.js, Python</li>
        <li>Tools: VS Code, Figma, Git</li>
      </ul>
      <h3>联系我</h3>
      <p>如果你有任何问题或合作意向，欢迎通过社交媒体联系我。</p>
    </div>
  </div>
);

const Footer = ({ darkMode }) => (
  <footer className={`py-8 border-t mt-auto ${darkMode ? 'border-gray-800 text-gray-500' : 'border-gray-200 text-gray-400'}`}>
    <div className="max-w-4xl mx-auto px-4 text-center">
      <p className="text-sm">© 2024 Alex's Blog. Built with React & Tailwind.</p>
      <div className="flex justify-center gap-4 mt-4">
        <a href="#" className="hover:text-blue-500 transition"><Github size={18}/></a>
        <a href="#" className="hover:text-blue-500 transition"><Twitter size={18}/></a>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [view, setView] = useState('home'); // home, post, about
  const [selectedPost, setSelectedPost] = useState(null);

  // Toggle Dark Mode Class on Body
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handlePostClick = (post) => {
    setSelectedPost(post);
    setView('post');
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setView('home');
    setSelectedPost(null);
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} setView={setView} />

      <main className="flex-grow w-full max-w-4xl mx-auto px-4 sm:px-6">
        {view === 'home' && (
          <>
            <Hero darkMode={darkMode} />
            <div className="flex items-center justify-between mb-6">
              <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>最新文章</h3>
              <div className={`relative ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  placeholder="搜索文章..." 
                  className={`pl-10 pr-4 py-2 rounded-lg text-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                    darkMode 
                      ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500' 
                      : 'bg-white border-gray-200 text-gray-900'
                  }`}
                />
              </div>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 mb-20">
              {BLOG_DATA.posts.map(post => (
                <PostCard 
                  key={post.id} 
                  post={post} 
                  onClick={() => handlePostClick(post)} 
                  darkMode={darkMode} 
                />
              ))}
            </div>
          </>
        )}

        {view === 'post' && selectedPost && (
          <PostDetail post={selectedPost} onBack={handleBack} darkMode={darkMode} />
        )}

        {view === 'about' && (
          <About darkMode={darkMode} />
        )}
      </main>

      <Footer darkMode={darkMode} />
    </div>
  );
}