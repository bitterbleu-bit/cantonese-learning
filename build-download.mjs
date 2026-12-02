import fs from'node:fs';import path from'node:path';
let html=fs.readFileSync('dist/index.html','utf8');
html=html.replace(/<script\b[^>]*src="([^"]+)"[^>]*><\/script>/g,(_,src)=>'<script type="module">'+fs.readFileSync(path.join('dist',src),'utf8').replace(/<\/script/gi,'<\\/script')+'</script>');
html=html.replace(/<link\b(?=[^>]*rel="stylesheet")[^>]*href="([^"]+)"[^>]*>/g,(_,href)=>'<style>'+fs.readFileSync(path.join('dist',href),'utf8')+'</style>');
html=html.replace('</head>','<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,'+encodeURIComponent(fs.readFileSync('src/robot-icon.svg','utf8'))+'"></head>');
fs.writeFileSync('cantonese-learning-download.html',html);console.log('Self-contained program:',Buffer.byteLength(html),'bytes. Lesson pictures are external and hidden offline.');
