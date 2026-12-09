declare module 'album-art' {
  type Size = 'small' | 'medium' | 'large';

  export default function albumArt(
    artist: string,
    options?: { album?: string, size?: Size },
  ): Promise<string>
}