const h=[["X-Content-Type-Options","nosniff"],["X-Frame-Options","DENY"],["Referrer-Policy","strict-origin-when-cross-origin"],["Permissions-Policy","camera=(), microphone=(), geolocation=()"],["Strict-Transport-Security","max-age=31536000"]].map(([key,value])=>({key,value}));
export default {poweredByHeader:false,headers:async()=>[{source:"/(.*)",headers:h}]};
