import { describe, it, expectTypeOf } from 'vitest';

import type { CldVideoPlayerProps } from '../../src/components/CldVideoPlayer/CldVideoPlayer.types';

// Type tests: Vitest's typecheck mode (see vitest.config.ts) runs these with `tsc`, so a wrong
// type fails `pnpm test`.

describe('CldVideoPlayer', () => {
  describe('CldVideoPlayerProps', () => {
    it('should accept cropMode and cropPadColor', () => {
      const fill: CldVideoPlayerProps = { src: 'turtle', aspectRatio: '16:9', cropMode: 'fill' };
      const pad: CldVideoPlayerProps = { src: 'turtle', aspectRatio: '16:9', cropMode: 'pad', cropPadColor: '#000000' };
      const smart: CldVideoPlayerProps = { src: 'turtle', aspectRatio: '16:9', cropMode: 'smart' };

      expectTypeOf(fill.cropMode).toEqualTypeOf<'fill' | 'pad' | 'smart' | (string & {}) | undefined>();
      expectTypeOf(pad.cropPadColor).toEqualTypeOf<string | undefined>();
      expectTypeOf(smart).toMatchTypeOf<CldVideoPlayerProps>();
    });

    it('should not require cropMode or cropPadColor', () => {
      expectTypeOf<{ src: string }>().toMatchTypeOf<CldVideoPlayerProps>();
    });

    it('should still accept a cropMode typed as a plain string', () => {
      const widened = { src: 'turtle', aspectRatio: '16:9', cropMode: 'fill' };
      const fromConfig: { cropMode: string } = { cropMode: 'pad' };

      expectTypeOf(widened).toMatchTypeOf<CldVideoPlayerProps>();
      expectTypeOf({ src: 'turtle', ...fromConfig }).toMatchTypeOf<CldVideoPlayerProps>();
    });
  });
});
