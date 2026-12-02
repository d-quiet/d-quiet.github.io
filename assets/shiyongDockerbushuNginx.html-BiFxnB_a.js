import{_ as s,c as i,a as e,o as l}from"./app-Ba0NzpXy.js";const a={};function c(d,n){return l(),i("div",null,n[0]||(n[0]=[e(`<h2 id="一、下载镜像" tabindex="-1"><a class="header-anchor" href="#一、下载镜像"><span>一、下载镜像</span></a></h2><blockquote><p>这里使用的是 nginx:alpine-slim 镜像，alpine镜像体积会更小，但是功能也比 nginx:latest 少一点。（nginx:latest 是基于 debian镜像，alpine 是更加轻量的镜像）。</p></blockquote><div class="language-Linux line-numbers-mode" data-highlighter="prismjs" data-ext="Linux" data-title="Linux"><pre><code><span class="line">docker pull nginx:alpine-slim</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><h2 id="二、创建挂载目录" tabindex="-1"><a class="header-anchor" href="#二、创建挂载目录"><span>二、创建挂载目录</span></a></h2><div class="language-Linux line-numbers-mode" data-highlighter="prismjs" data-ext="Linux" data-title="Linux"><pre><code><span class="line"># 配置文件</span>
<span class="line">mkdir -p /usr/local/nginx/conf</span>
<span class="line"># 静态页面</span>
<span class="line">mkdir -p /usr/local/nginx/html</span>
<span class="line"># 日志</span>
<span class="line">mkdir -p /usr/local/nginx/logs</span>
<span class="line"># 配置 https，如果不需要可以忽略</span>
<span class="line">mkdir -p /usr/local/nginx/ssl</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="三、拷贝容器中的文件到宿主机" tabindex="-1"><a class="header-anchor" href="#三、拷贝容器中的文件到宿主机"><span>三、拷贝容器中的文件到宿主机</span></a></h2><div class="language-Linux line-numbers-mode" data-highlighter="prismjs" data-ext="Linux" data-title="Linux"><pre><code><span class="line"># 先启动一个容器，我们只需要它的文件</span>
<span class="line">docker run --name nginx -p 10000:80 -d nginx:alpine-slim</span>
<span class="line"># 将容器 nginx.conf 文件复制到宿主机</span>
<span class="line">docker cp nginx:/etc/nginx/nginx.conf /usr/local/nginx/conf/nginx.conf</span>
<span class="line"># 将容器 conf.d 文件夹下内容复制到宿主机</span>
<span class="line">docker cp nginx:/etc/nginx/conf.d /usr/local/nginx/conf</span>
<span class="line"># 将容器中的 html 文件夹复制到宿主机</span>
<span class="line">docker cp nginx:/usr/share/nginx/html /usr/local/nginx</span>
<span class="line"># 将容器中的 ssl 文件夹复制到宿主机</span>
<span class="line">docker cp nginx:/etc/ssl /usr/local/nginx</span>
<span class="line"># 停止并删除该容器</span>
<span class="line">docker stop nginx &amp;&amp; docker rm nginx</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="四、启动真正的容器" tabindex="-1"><a class="header-anchor" href="#四、启动真正的容器"><span>四、启动真正的容器</span></a></h2><div class="language-Linux line-numbers-mode" data-highlighter="prismjs" data-ext="Linux" data-title="Linux"><pre><code><span class="line">docker run \\</span>
<span class="line">-p 80:80 \\</span>
<span class="line">-p 443:443 \\</span>
<span class="line">-v /usr/local/nginx/conf/nginx.conf:/etc/nginx/nginx.conf \\</span>
<span class="line">-v /usr/local/nginx/conf/conf.d:/etc/nginx/conf.d \\</span>
<span class="line">-v /usr/local/nginx/log:/var/log/nginx \\</span>
<span class="line">-v /usr/local/nginx/html:/usr/share/nginx/html \\</span>
<span class="line">-v /usr/local/nginx/ssl:/etc/ssl  --name nginx -d nginx:alpine-slim</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`,9)]))}const p=s(a,[["render",c],["__file","shiyongDockerbushuNginx.html.vue"]]),t=JSON.parse('{"path":"/blogs/Docker/2026/shiyongDockerbushuNginx.html","title":"使用 Docker 部署 Nginx","lang":"en-US","frontmatter":{"title":"使用 Docker 部署 Nginx","date":"2026/10/10","tags":["Docker部署Nginx"],"categories":["Docker"]},"headers":[{"level":2,"title":"一、下载镜像","slug":"一、下载镜像","link":"#一、下载镜像","children":[]},{"level":2,"title":"二、创建挂载目录","slug":"二、创建挂载目录","link":"#二、创建挂载目录","children":[]},{"level":2,"title":"三、拷贝容器中的文件到宿主机","slug":"三、拷贝容器中的文件到宿主机","link":"#三、拷贝容器中的文件到宿主机","children":[]},{"level":2,"title":"四、启动真正的容器","slug":"四、启动真正的容器","link":"#四、启动真正的容器","children":[]}],"git":{},"filePathRelative":"blogs/Docker/2026/使用Docker部署Nginx.md"}');export{p as comp,t as data};
