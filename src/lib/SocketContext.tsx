'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

export interface PlayerData {
  id: string;
  ptn: string;
  name: string;
  rune: string;
}

interface SocketContextValue {
  socket: Socket | null;
  players: Record<string, PlayerData>;
}

const SocketContext = createContext<SocketContextValue>({ socket: null, players: {} });

export function SocketProvider({ children, isAwakened, ptn, name, rune }: { children: React.ReactNode, isAwakened: boolean, ptn: string, name: string, rune: string }) {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [players, setPlayers] = useState<Record<string, PlayerData>>({});

  useEffect(() => {
    if (!isAwakened) return;

    const s = io();
    setSocket(s);

    s.on('connect', () => {
      s.emit('playerAwakened', { ptn, name, rune });
    });

    s.on('currentPlayers', (serverPlayers: Record<string, PlayerData>) => {
      const others = { ...serverPlayers };
      delete others[s.id as string];
      setPlayers(others);
    });

    s.on('newPlayer', (player: PlayerData) => {
      if (player.id !== s.id) {
        setPlayers(prev => ({ ...prev, [player.id]: player }));
      }
    });

    s.on('playerUpdated', (player: PlayerData) => {
      if (player.id !== s.id) {
        setPlayers(prev => ({ ...prev, [player.id]: player }));
      }
    });

    s.on('playerDisconnected', (id: string) => {
      setPlayers(prev => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    });

    return () => {
      s.disconnect();
    };
  }, [isAwakened, ptn, name, rune]);

  return (
    <SocketContext.Provider value={{ socket, players }}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  return useContext(SocketContext);
}
