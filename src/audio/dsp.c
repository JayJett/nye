#include <math.h>
#include <stdlib.h>
// time-varying state variable filter; mode 0 low, 1 band, 2 high
void svf(const float*x,float*y,const float*fc,float q,int mode,int n,float sr){double a=0,b=0;double k=1.0/q;for(int i=0;i<n;i++){double f=fc[i];if(f>sr*.45)f=sr*.45;if(f<10)f=10;double g=tan(M_PI*f/sr);double a1=1/(1+g*(g+k)),a2=g*a1,a3=g*a2;double v3=x[i]-b,v1=a1*a+a2*v3,v2=b+a2*a+a3*v3;a=2*v1-a;b=2*v2-b;y[i]=mode==0?v2:mode==1?v1*k:x[i]-k*v1-v2;}}
static double blep(double t,double d){if(t<d){t/=d;return t+t-t*t-1;}if(t>1-d){t=(t-1)/d;return t*t+t+t+1;}return 0;}
void saw(float*y,const float*f,double ph,int n,float sr){double p=ph;for(int i=0;i<n;i++){double d=f[i]/sr;y[i]+=2*p-1-blep(p,d);p+=d;if(p>=1)p-=1;}}
void sqr(float*y,const float*f,double ph,float w,int n,float sr){double p=ph;for(int i=0;i<n;i++){double d=f[i]/sr;double v=p<w?1:-1;v+=blep(p,d);double p2=p-w;if(p2<0)p2+=1;v-=blep(p2,d);y[i]+=v;p+=d;if(p>=1)p-=1;}}
// look-ahead peak limiter on linked stereo
void limit(float*l,float*r,int n,float ceil_,int look,float rel){float g=1;float*env=malloc(sizeof(float)*n);for(int i=0;i<n;i++){float m=fabsf(l[i]);if(fabsf(r[i])>m)m=fabsf(r[i]);env[i]=m>ceil_?ceil_/m:1;}
 float*t=malloc(sizeof(float)*n);for(int i=0;i<n;i++){float m=1;int e=i+look<n?i+look:n-1;for(int j=i;j<=e;j+=2)if(env[j]<m)m=env[j];t[i]=m;}
 float at=1-expf(-3.0f/look);for(int i=0;i<n;i++){float k=t[i]<g?at:rel;g+=(t[i]-g)*k;l[i]*=g;r[i]*=g;if(l[i]>ceil_)l[i]=ceil_;if(l[i]<-ceil_)l[i]=-ceil_;if(r[i]>ceil_)r[i]=ceil_;if(r[i]<-ceil_)r[i]=-ceil_;}free(env);free(t);}
