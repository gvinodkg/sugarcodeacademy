import React, { useState } from 'react';
import { 
  BookOpen, Code, Trophy, Users, CheckCircle, 
  ChevronRight, Briefcase, ChevronDown, BarChart, 
  Target, Award, MonitorPlay, Zap, Calendar
} from 'lucide-react';

const Header = () => (
  <header className="bg-white shadow-sm sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
      <div className="flex items-center">
        <span className="text-2xl font-black tracking-tighter text-slate-900 lowercase">
          sugarcode<span className="text-cyan-600">.academy</span>
        </span>
      </div>
      <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
        <a href="#opportunity" className="hover:text-cyan-600 transition-colors">The Opportunity</a>
        <a href="#curriculum" className="hover:text-cyan-600 transition-colors">Curriculum</a>
        <a href="#career" className="hover:text-cyan-600 transition-colors">Career Impact</a>
      </div>
      <div className="w-20 md:hidden"></div>
    </div>
  </header>
);

const Hero = () => (
  <section className="bg-slate-50 pt-16 pb-20 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <span className="text-2xl font-black tracking-tighter text-slate-900 lowercase">
          sugarcode<span className="text-cyan-600">.academy</span>
      </span>
      <div className="inline-flex items-center px-4 py-2 rounded-full bg-cyan-100 text-cyan-800 font-semibold text-sm mb-6">
        <Zap className="w-4 h-4 mr-2" />
        The definitive program 
      </div>
      <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
        Master <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">Data Structures & Algorithms</span>
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-600 mx-auto mb-10">
        Crack top-tier tech interviews and build a foundation that separates great engineers from average ones. A rigorous 12-week journey from basics to advanced mastery.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <Code className="w-8 h-8 text-cyan-500 mx-auto mb-3" />
          <div className="text-2xl font-bold text-slate-900">500+</div>
          <div className="text-sm text-slate-500">Problems Solved</div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <MonitorPlay className="w-8 h-8 text-blue-500 mx-auto mb-3" />
          <div className="text-2xl font-bold text-slate-900">Live Sessions</div>
          <div className="text-sm text-slate-500">Interactive Learning</div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <Calendar className="w-8 h-8 text-cyan-500 mx-auto mb-3" />
          <div className="text-2xl font-bold text-slate-900">12 Weeks</div>
          <div className="text-sm text-slate-500">Intensive Course</div>
        </div>
      </div>
    </div>
  </section>
);

const CurriculumAccordion = ({ title, topics, sessions }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-slate-200 rounded-xl mb-4 overflow-hidden bg-white">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-5 text-left focus:outline-none hover:bg-slate-50 transition-colors"
      >
        <span className="font-bold text-slate-800 text-lg">{title}</span>
        <div className="flex items-center space-x-4">
          {sessions && <span className="text-xs font-semibold text-cyan-600 bg-cyan-100 px-3 py-1 rounded-full whitespace-nowrap">{sessions}</span>}
          <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </button>
      {isOpen && (
        <div className="p-5 pt-0 border-t border-slate-100 bg-slate-50/50">
          <ul className="grid md:grid-cols-2 gap-y-3 gap-x-6 mt-4">
            {topics.map((topic, idx) => (
              <li key={idx} className="flex items-start">
                <ChevronRight className="w-4 h-4 text-cyan-500 mr-2 shrink-0 mt-0.5" />
                <span className="text-slate-600 text-sm">{topic}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

const Curriculum = () => {
  const curriculumData = [
    {
      module: "MODULE 1",
      level: "BEGINNER LEVEL",
      color: "bg-emerald-100 text-emerald-800 border-emerald-200",
      description: "Introduction to programming and core logic building.",
      sections: [
        { 
          title: "1. Java Fundamentals", 
          topics: ["Introduction to Java", "Input / output and data types", "Operators", "Conditionals", "Loops", "Pattern problems", "Functions"] 
        },
        { 
          title: "2. Data & Strings", 
          topics: ["1D and 2D arrays", "String implementation", "OOP basics", "Maths fundamentals", "Logical thinking exercises"] 
        }
      ]
    },
    {
      module: "MODULE 2",
      level: "INTERMEDIATE LEVEL",
      color: "bg-blue-100 text-blue-800 border-blue-200",
      description: "Transitioning to structured problem solving and complexity analysis.",
      sections: [
        { 
          title: "1. Complexity & Arrays", 
          topics: ["Introduction to problem solving", "Time and space complexity analysis — Big O", "Introduction to arrays", "Array techniques — prefix sums, sliding windows", "Memory management basics"] 
        },
        { 
          title: "2. Core Fundamentals", 
          topics: ["Sorting basics — bubble, selection, insertion", "Bit manipulation basics — AND, OR, XOR, shifts", "Problems on strings", "Maths"] 
        }
      ]
    },
    {
      module: "MODULE 3",
      level: "ADVANCED LEVEL (PHASE A)",
      color: "bg-cyan-100 text-cyan-800 border-cyan-200",
      description: "Deep dive into advanced linear patterns and recursive thinking.",
      sections: [
        { 
          title: "1. Arrays (Advanced)", 
          sessions: "2-3 SESSIONS",
          topics: ["Subarray problems", "Prefix sum patterns", "Sliding window patterns", "Subset and subsequence problems", "2D array manipulation"] 
        },
        { 
          title: "2. Bit Manipulation", 
          topics: ["Bitwise operations deep dive", "Bit tricks — count set bits, power of 2", "XOR problems", "Bitmask basics"] 
        },
        { 
          title: "3. Recursion", 
          topics: ["Base case and recursive leap of faith", "Recursion on arrays and strings", "Subsets, permutations via recursion", "Recursion tree analysis"] 
        },
        { 
          title: "4. Sorting", 
          sessions: "2 SESSIONS",
          topics: ["Merge sort — divide and conquer", "Quick sort — partition logic", "Heap sort", "Counting sort, radix sort", "Sort-based problem patterns", "Inversion count using merge sort"] 
        },
        { 
          title: "5. Binary Search (Searching)", 
          sessions: "2 SESSIONS",
          topics: ["Classic binary search on arrays", "Binary search on answer space", "Search in rotated sorted array", "Finding first / last occurrence", "Square root, peak element", "Median of two sorted arrays"] 
        }
      ]
    },
    {
      module: "MODULE 4",
      level: "ADVANCED LEVEL (PHASE B)",
      color: "bg-indigo-100 text-indigo-800 border-indigo-200",
      description: "Mastering complex linear structures and hashing mechanisms.",
      sections: [
        { 
          title: "1. Two Pointers", 
          topics: ["Two-sum sorted array", "Container with most water", "Trapping rainwater", "3-sum problem", "Dutch national flag", "Merge sorted arrays in-place"] 
        },
        { 
          title: "2. Hashing", 
          sessions: "2 SESSIONS",
          topics: ["Hash maps and hash sets", "Collision handling — chaining, probing", "Frequency counting problems", "Two-sum and k-sum patterns", "Subarray with given sum", "Longest consecutive sequence"] 
        },
        { 
          title: "3. Linked Lists", 
          sessions: "2 SESSIONS",
          topics: ["Singly & doubly linked list implementation", "Reversal — iterative and recursive", "Detect and remove cycle (Floyd's)", "Merge two sorted lists", "Find middle node", "LRU Cache implementation", "Flatten a linked list"] 
        },
        { 
          title: "4. Stacks", 
          sessions: "2 SESSIONS",
          topics: ["Stack using array / linked list", "Valid parentheses / bracket matching", "Next greater / smaller element", "Largest rectangle in histogram", "Evaluate reverse polish notation", "Monotonic stack patterns"] 
        },
        { 
          title: "5. Queues & Deques", 
          topics: ["Queue using stacks", "Circular queue", "Deque — sliding window maximum", "BFS using queue", "First non-repeating character stream"] 
        }
      ]
    },
    {
      module: "MODULE 5",
      level: "ADVANCED LEVEL (PHASE C)",
      color: "bg-purple-100 text-purple-800 border-purple-200",
      description: "Non-linear data structures and algorithmic paradigms.",
      sections: [
        { 
          title: "1. Binary Trees", 
          sessions: "2 SESSIONS",
          topics: ["Traversals — inorder, preorder, postorder, level", "Height, diameter, balanced check", "Lowest common ancestor", "Path sum problems", "Views — left, right, top, bottom", "Serialize and deserialize", "Morris traversal"] 
        },
        { 
          title: "2. BST", 
          topics: ["Insert, search, delete in BST", "Validate BST", "Kth smallest / largest", "BST to sorted doubly linked list", "Two-sum in BST", "Recover BST (swapped nodes)"] 
        },
        { 
          title: "3. Greedy", 
          sessions: "2 SESSIONS",
          topics: ["Activity selection problem", "Fractional knapsack", "Job scheduling", "Gas station problem", "Jump game", "Interval problems — merge, insert"] 
        },
        { 
          title: "4. Backtracking", 
          sessions: "2 SESSIONS",
          topics: ["N-Queens problem", "Sudoku solver", "Rat in a maze", "Generate all subsets / permutations", "Word search, letter combinations", "Pruning and state management"] 
        }
      ]
    },
    {
      module: "MODULE 6",
      level: "MASTER LEVEL",
      color: "bg-slate-800 text-white border-slate-900",
      description: "Dynamic programming and advanced graph theory.",
      sections: [
        { 
          title: "1. Dynamic Programming", 
          sessions: "4 SESSIONS",
          topics: ["Memoization vs tabulation", "Climbing stairs, Fibonacci variants", "0/1 knapsack problem", "Longest common subsequence (LCS)", "Longest increasing subsequence (LIS)", "Edit distance", "Coin change — count and min", "Matrix chain multiplication", "Palindrome partitioning", "DP on strings, subsequences"] 
        },
        { 
          title: "2. Graphs", 
          sessions: "5 SESSIONS",
          topics: ["Representations — adjacency list/matrix", "BFS and DFS traversal", "Detect cycle — undirected and directed", "Topological sort (DFS + Kahn's BFS)", "Dijkstra's shortest path", "Bellman-Ford algorithm", "Floyd-Warshall all-pairs shortest paths", "Prim's and Kruskal's MST", "Disjoint Set Union (DSU)", "Strongly connected components (Kosaraju)", "Bipartite check"] 
        }
      ]
    }
  ];

  return (
    <section id="curriculum" className="py-20 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Comprehensive 12-Week Curriculum</h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            From "Hello World" to complex Graph algorithms, our curriculum is engineered for 
            step-by-step mastery across progressive levels.
          </p>
        </div>

        <div className="space-y-20">
          {curriculumData.map((module, mIdx) => (
            <div key={mIdx} className="relative">
              {/* Level Badge and Module Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                <div>
                  <div className={`inline-block px-3 py-1 rounded-md text-xs font-bold border mb-3 tracking-wider ${module.color}`}>
                    {module.level}
                  </div>
                  <h3 className="text-4xl font-black text-slate-900 tracking-tight">{module.module}</h3>
                </div>
                <p className="text-slate-500 max-w-md md:text-right font-medium italic">
                  {module.description}
                </p>
              </div>
              
              <div className="space-y-4">
                {module.sections.map((sec, sIdx) => (
                  <CurriculumAccordion 
                    key={sIdx} 
                    title={sec.title} 
                    topics={sec.topics} 
                    sessions={sec.sessions}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Opportunity = () => (
  <section id="opportunity" className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-slate-900">Why DSA? The Opportunity</h2>
        <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
          Every top tech company screens engineers through Data Structures and Algorithms. 
          These are the foundational skills that unlock exceptional career growth.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
        {[
          { stat: "73%", text: "Tech rejections due to poor DSA skills" },
          { stat: "3x", text: "Higher salary for those who clear core rounds" },
          { stat: "40+ LPA", text: "Avg CTC for strong engineers" },
          { stat: "49%", text: "Companies struggle to hire skilled developers" }
        ].map((item, idx) => (
          <div key={idx} className="text-center p-6 bg-slate-50 rounded-2xl">
            <div className="text-4xl font-extrabold text-cyan-600 mb-2">{item.stat}</div>
            <div className="text-sm font-medium text-slate-700">{item.text}</div>
          </div>
        ))}
      </div>

      <h3 className="text-2xl font-bold text-slate-900 text-center mb-8">Who Should Join?</h3>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="border border-slate-200 rounded-2xl p-8 hover:shadow-lg transition-shadow">
          <h4 className="text-xl font-bold text-slate-900 mb-2">Freshers <span className="text-cyan-600 text-sm font-semibold">(0-1 yr)</span></h4>
          <ul className="space-y-3 mt-4">
            <li className="flex items-start"><CheckCircle className="w-5 h-5 text-cyan-500 mr-2 shrink-0" /><span className="text-sm text-slate-600">Break into top product companies right out of college</span></li>
            <li className="flex items-start"><CheckCircle className="w-5 h-5 text-cyan-500 mr-2 shrink-0" /><span className="text-sm text-slate-600">Compete with top-tier grads on equal footing</span></li>
            <li className="flex items-start"><CheckCircle className="w-5 h-5 text-cyan-500 mr-2 shrink-0" /><span className="text-sm text-slate-600">Land competitive 15-30 LPA offers</span></li>
          </ul>
        </div>
        <div className="border border-slate-200 rounded-2xl p-8 hover:shadow-lg transition-shadow bg-cyan-50/50">
          <h4 className="text-xl font-bold text-slate-900 mb-2">Working Devs <span className="text-cyan-600 text-sm font-semibold">(1-5 yrs)</span></h4>
          <ul className="space-y-3 mt-4">
            <li className="flex items-start"><CheckCircle className="w-5 h-5 text-cyan-500 mr-2 shrink-0" /><span className="text-sm text-slate-600">Move from service to product companies</span></li>
            <li className="flex items-start"><CheckCircle className="w-5 h-5 text-cyan-500 mr-2 shrink-0" /><span className="text-sm text-slate-600">Double or triple your current salary</span></li>
            <li className="flex items-start"><CheckCircle className="w-5 h-5 text-cyan-500 mr-2 shrink-0" /><span className="text-sm text-slate-600">Stop getting rejected in coding rounds</span></li>
          </ul>
        </div>
        <div className="border border-slate-200 rounded-2xl p-8 hover:shadow-lg transition-shadow">
          <h4 className="text-xl font-bold text-slate-900 mb-2">Senior Engineers <span className="text-cyan-600 text-sm font-semibold">(5+ yrs)</span></h4>
          <ul className="space-y-3 mt-4">
            <li className="flex items-start"><CheckCircle className="w-5 h-5 text-cyan-500 mr-2 shrink-0" /><span className="text-sm text-slate-600">Clear senior engineer rounds at top tech firms</span></li>
            <li className="flex items-start"><CheckCircle className="w-5 h-5 text-cyan-500 mr-2 shrink-0" /><span className="text-sm text-slate-600">Qualify for Staff / Principal / L6+ roles</span></li>
            <li className="flex items-start"><CheckCircle className="w-5 h-5 text-cyan-500 mr-2 shrink-0" /><span className="text-sm text-slate-600">Write highly optimized, production-ready code</span></li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

const CareerImpact = () => (
  <section id="career" className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-slate-900">Career Impact</h2>
        <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
          The data is clear - engineers who invest in DSA earn significantly more and have access to a completely different tier of opportunities.
        </p>
      </div>

      <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-white">
            <thead className="bg-slate-800 text-cyan-400">
              <tr>
                <th className="p-6 font-semibold">Experience Level</th>
                <th className="p-6 font-semibold text-slate-400">Without DSA</th>
                <th className="p-6 font-semibold">With DSA Mastery</th>
                <th className="p-6 font-semibold text-center">Growth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {[
                { level: "Fresher / 0-1 yr", without: "3-6 LPA", with: "12-25 LPA", jump: "4x" },
                { level: "Junior Dev / 1-3 yrs", without: "6-10 LPA", with: "18-35 LPA", jump: "3x" },
                { level: "Mid-Level / 3-5 yrs", without: "10-18 LPA", with: "30-55 LPA", jump: "2.5x" },
                { level: "Senior Dev / 5+ yrs", without: "15-22 LPA", with: "45-80 LPA", jump: "2.5x" },
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-800/50 transition-colors">
                  <td className="p-6 font-medium">{row.level}</td>
                  <td className="p-6 text-slate-400">{row.without}</td>
                  <td className="p-6 text-cyan-300 font-bold">{row.with}</td>
                  <td className="p-6 text-center text-green-400 font-black">{row.jump}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
);

const Support = () => (
  <section className="py-20 bg-slate-900 text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold">Placement Assistance & Support</h2>
        <p className="mt-4 text-cyan-200 max-w-2xl mx-auto">
          We don't just teach - we get you placed. Our career support is built to help you land your dream offer.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          {
            icon: <MonitorPlay className="w-8 h-8 text-cyan-400" />,
            title: "Mock Interviews",
            items: ["1-on-1 with real-time industry experts", "Recorded review sessions", "Detailed approach feedback", "Company-specific simulations"]
          },
          {
            icon: <Briefcase className="w-8 h-8 text-cyan-400" />,
            title: "Profile Makeover",
            items: ["ATS-optimized resume", "LinkedIn optimization", "GitHub cleanup & highlights", "Portfolio presentation"]
          },
          {
            icon: <Trophy className="w-8 h-8 text-cyan-400" />,
            title: "Interview Bootcamp",
            items: ["Weekly live sessions", "Company-wise problem sets", "STAR method behavioral prep", "Offer negotiation tactics"]
          },
          {
            icon: <Users className="w-8 h-8 text-cyan-400" />,
            title: "Network & Referrals",
            items: ["Direct referrals to top partners", "Exclusive job portal access", "Placed alumni network", "Active peer community"]
          }
        ].map((feature, idx) => (
          <div key={idx} className="bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-cyan-500 transition-colors">
            <div className="mb-4">{feature.icon}</div>
            <h4 className="text-lg font-bold mb-4">{feature.title}</h4>
            <ul className="space-y-2">
              {feature.items.map((item, i) => (
                <li key={i} className="text-sm text-slate-300 flex items-start">
                  <span className="text-cyan-500 mr-2">•</span> {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-white py-12 border-t border-slate-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div className="mb-6">
        <span className="text-3xl font-black tracking-tighter text-slate-900 lowercase">
          sugarcode<span className="text-cyan-600">.academy</span>
        </span>
      </div>
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Master the Code. Own Your Career.</h2>
      <p className="mt-8 text-slate-500 text-sm">
        © {new Date().getFullYear()} sugarcode.academy. All rights reserved.
      </p>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-cyan-200">
      <Header />
      <Hero />
      <Opportunity />
      <Curriculum />
      <CareerImpact />
      <Support />
      <Footer />
    </div>
  );
}