import React, { useEffect, useState } from 'react';
import { Star, GitFork, Users, BookOpen } from 'lucide-react';
import { FadeIn } from '../components/ui/FadeIn';

interface GithubStats {
  followers: number;
  public_repos: number;
  login: string;
  html_url: string;
}

interface Repo {
  id: number;
  name: string;
  description: string;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  language: string;
}

import { GitHubCalendar } from 'react-github-calendar';

const GITHUB_USERNAME = 'panchalyuvraj125';

export function Github() {
  const [stats, setStats] = useState<GithubStats | null>(null);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGithubData() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=stars&per_page=4`)
        ]);

        if (userRes.ok && reposRes.ok) {
          const userData = await userRes.json();
          const reposData = await reposRes.json();
          setStats(userData);
          setRepos(reposData);
        }
      } catch (error) {
        console.error("Error fetching GitHub data", error);
      } finally {
        setLoading(false);
      }
    }

    fetchGithubData();
  }, []);

  return (
    <section id="github" className="w-full bg-[#FFFFFF] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] py-20 sm:py-24 md:py-32 px-5 sm:px-8 md:px-10 -mt-10 sm:-mt-12 md:-mt-14 relative z-30">
      <div className="container mx-auto">
        <FadeIn y={40} className="w-full mb-16 sm:mb-20">
          <div className="flex items-center justify-center gap-6">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#0C0C0C] hidden md:block"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
            <h2 className="text-[#0C0C0C] font-black uppercase leading-none tracking-tight text-center text-[clamp(2.5rem,8vw,100px)]">
              Open Source
            </h2>
          </div>
        </FadeIn>

        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10">
          
          {/* Stats Sidebar */}
          <FadeIn x={-40} className="w-full lg:w-1/3 flex flex-col gap-6">
            <div className="bg-[#0C0C0C] rounded-3xl p-8 text-[#D7E2EA] flex flex-col shadow-2xl">
              <h3 className="text-xl font-bold uppercase tracking-widest mb-8 border-b border-white/10 pb-4">Profile Stats</h3>
              
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Users size={20} className="text-[#D7E2EA]/60" />
                    <span className="font-medium text-lg uppercase">Followers</span>
                  </div>
                  <span className="font-black text-2xl">{loading ? '-' : stats?.followers || 0}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <BookOpen size={20} className="text-[#D7E2EA]/60" />
                    <span className="font-medium text-lg uppercase">Repositories</span>
                  </div>
                  <span className="font-black text-2xl">{loading ? '-' : stats?.public_repos || 0}</span>
                </div>
              </div>

              <a 
                href={stats?.html_url || `https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noreferrer"
                className="mt-10 w-full py-4 border-2 border-[#D7E2EA] rounded-full text-center font-bold uppercase tracking-widest hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors"
              >
                View GitHub
              </a>
            </div>
          </FadeIn>

          {/* Pinned Repos */}
          <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {loading ? (
              [1, 2, 3, 4].map(i => (
                <div key={i} className="bg-gray-100 rounded-3xl p-8 border border-gray-200 animate-pulse h-[200px]" />
              ))
            ) : (
              repos.map((repo, idx) => (
                <FadeIn key={repo.id} delay={idx * 0.1}>
                  <a 
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="block h-full bg-[#0C0C0C] rounded-3xl p-6 sm:p-8 border border-[#0C0C0C] hover:-translate-y-2 transition-transform duration-300 shadow-xl group"
                  >
                    <h4 className="text-white font-bold text-xl mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#646973] group-hover:to-[#BBCCD7] transition-all">
                      {repo.name}
                    </h4>
                    <p className="text-[#D7E2EA]/60 text-sm mb-6 line-clamp-2">
                      {repo.description || "No description provided."}
                    </p>
                    
                    <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-[#D7E2EA]">
                      {repo.language && (
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-blue-400" />
                          {repo.language}
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <Star size={14} />
                        {repo.stargazers_count}
                      </div>
                      <div className="flex items-center gap-1">
                        <GitFork size={14} />
                        {repo.forks_count}
                      </div>
                    </div>
                  </a>
                </FadeIn>
              ))
            )}
            
            {!loading && repos.length === 0 && (
              <div className="col-span-1 sm:col-span-2 h-[200px] flex items-center justify-center bg-gray-100 rounded-3xl">
                <span className="text-[#0C0C0C]/40 font-bold uppercase tracking-widest">No repositories found</span>
              </div>
            )}
          </div>

        </div>

        <FadeIn y={30} className="w-full mt-16 max-w-6xl mx-auto bg-[#0C0C0C] rounded-3xl p-6 sm:p-8 border border-[#0C0C0C] shadow-2xl overflow-x-auto">
          <h3 className="text-white font-bold text-xl mb-8 uppercase tracking-widest text-center sm:text-left border-b border-white/10 pb-4">Contribution Graph</h3>
          <div className="flex justify-center min-w-[750px] pointer-events-auto">
            <GitHubCalendar 
              username={GITHUB_USERNAME} 
              colorScheme="dark"
              theme={{
                dark: ['#1a1a1a', '#34424f', '#4f6c7c', '#729eb3', '#BBCCD7']
              }}
              style={{ color: '#D7E2EA' }}
            />
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
