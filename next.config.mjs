const nextConfig = { poweredByHeader:false, images:{remotePatterns:[{protocol:'https',hostname:'cdn.shopify.com'}]}, async headers(){return [{source:'/:path*',headers:[{key:'X-Content-Type-Options',value:'nosniff'},{key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},{key:'X-Frame-Options',value:'SAMEORIGIN'}]}]}, experimental:{cpus:2} };
export default nextConfig;
