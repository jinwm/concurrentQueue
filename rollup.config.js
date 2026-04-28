import babel from '@rollup/plugin-babel';
import { terser } from 'rollup-plugin-terser';

export default {
  input: 'index.js',
  output: [
    {
      file: 'dist/concurrentqueue.cjs.js',
      format: 'cjs'
    },
    {
      file: 'dist/concurrentqueue.esm.js',
      format: 'es'
    },
    {
      file: 'dist/concurrentqueue.umd.js',
      format: 'umd',
      name: 'ConcurrentQueue'
    }
  ],
  plugins: [
    babel({
      babelHelpers: 'bundled',
      presets: [['@babel/preset-env', { targets: '> 0.25%, not dead' }]]
    }),
    terser()
  ]
};
