"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLondon } from "@/lib/storage/store";
import {
  Play,
  Pause,
  SkipForward,
  Settings,
  Mail,
  Compass,
  Layers,
  BookOpen,
  Terminal,
  Sparkles,
  Heart,
  FileText,
  Inbox,
} from "lucide-react";

export const TopNavbar: React.FC = () => {
  const pathname = usePathname();
  const { nowPlaying, toggleSpotifyPlay, skipSpotifyTrack, sources } = useLondon();

  const navLinks = [
    { href: "/atlas", label: "Atlas", icon: Compass },
    { href: "/tasks", label: "Ledger", icon: Layers },
    { href: "/deck", label: "Deck", icon: Sparkles },
    { href: "/archive", label: "Archives", icon: BookOpen },
    { href: "/academics", label: "Academics", icon: BookOpen },
    { href: "/forge", label: "Forge", icon: Terminal },
    { href: "/citadel", label: "Citadel", icon: Heart },
    { href: "/summaries", label: "Summaries", icon: FileText },
    { href: "/inbox", label: "Inbox", icon: Inbox },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 md:px-10 pt-3 pb-6 rounded-b-[28px] md:rounded-b-full bg-primary-dark/90 backdrop-blur-md border-b-2 border-brass-dark shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
      {/* Brand Identity */}
      <div className="flex items-center gap-3">
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full border border-brass-light/60 bg-surface-card flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
            <span className="font-display-hero text-xl text-brass-light font-bold">L</span>
          </div>
          <span className="font-display-hero text-2xl text-brass-light tracking-widest uppercase hidden sm:inline-block">
            London
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden xl:flex items-center gap-5 ml-4">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-headline-md text-xs uppercase tracking-widest transition-all duration-200 ${
                  isActive
                    ? "text-brass-light border-b-2 border-brass-light pb-0.5 font-semibold"
                    : "text-on-primary-container opacity-75 hover:opacity-100 hover:text-brass-light"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Spotify Now-Playing Mini-Dock */}
      {sources.spotify_connected && (
        <div className="hidden lg:flex items-center gap-3 bg-surface-container/70 border border-primary-light/60 rounded-full px-4 py-1.5 shadow-beveled max-w-xs">
          <img
            src={nowPlaying.albumArt}
            alt="Now Playing Album Art"
            className="w-7 h-7 rounded-full object-cover border border-brass-light/50"
          />
          <div className="flex flex-col min-w-0 pr-1">
            <span className="font-body-md text-xs font-semibold text-on-surface truncate max-w-[120px]">
              {nowPlaying.title}
            </span>
            <span className="font-label-mono text-[10px] text-ink-muted truncate max-w-[120px]">
              {nowPlaying.artist}
            </span>
          </div>
          <div className="flex items-center gap-1 text-brass-light">
            <button
              onClick={toggleSpotifyPlay}
              className="p-1 hover:scale-110 active:scale-95 transition-transform"
            >
              {nowPlaying.isPlaying ? <Pause size={14} /> : <Play size={14} />}
            </button>
            <button
              onClick={skipSpotifyTrack}
              className="p-1 hover:scale-110 active:scale-95 transition-transform"
            >
              <SkipForward size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Trailing Quick Actions */}
      <div className="flex items-center gap-3 text-brass-light">
        <Link
          href="/digest"
          className="p-2 rounded-full hover:bg-primary-light/60 transition-colors relative group"
          title="Daily Postcard Digest"
        >
          <Mail size={20} className="group-hover:scale-110 transition-transform" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-alert-rust rounded-full" />
        </Link>
        <Link
          href="/settings"
          className="p-2 rounded-full hover:bg-primary-light/60 transition-colors group"
          title="Command Settings"
        >
          <Settings size={20} className="group-hover:rotate-45 transition-transform duration-300" />
        </Link>
      </div>
    </header>
  );
};
