import react from '@vitejs/plugin-react';export default {base:'./',plugins:[react()],build:{rollupOptions:{output:{inlineDynamicImports:true}}}}
