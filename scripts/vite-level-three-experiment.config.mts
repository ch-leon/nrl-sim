// Explicit scratch-only vite-node/vitest entrypoint. Never used by the app build.
import { createHash } from 'node:crypto';
import { defineConfig, mergeConfig, type Plugin, type UserConfig } from 'vite';
import base from '../vite.config';
import { overlayLevelThree } from './levelThreeOverlay.mjs';

const sourceSha = '9d5ae15b5440e8f59887c633bbee4575f69b3d10b449a1d5b9c478f4170e6c14';
const levelThreeExperiment:Plugin = {
  name:'qa-level-three-copy-experiment',
  enforce:'pre',
  transform(code,id) {
    if (!id.split('?')[0]?.endsWith('/src/systems/cardWeek.ts')) return null;
    if (createHash('sha256').update(code).digest('hex')!==sourceSha) throw new Error('Unexpected #900 experiment base');
    return overlayLevelThree(code);
  },
};
export default defineConfig(env => {
  if (env.command!=='serve') throw new Error('#900 is a QA-only loader, never a production build');
  return mergeConfig(typeof base==='function' ? (base as (e:typeof env)=>UserConfig)(env) : base, {plugins:[levelThreeExperiment]});
});
