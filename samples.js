'use strict';
/*! Bootstrap Icons 1.13.1 • https://icons.getbootstrap.com/
The MIT License (MIT)

Copyright (c) 2019-2024 The Bootstrap Authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
const icons={
  "globe": "<path d=\"M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m7.5-6.923c-.67.204-1.335.82-1.887 1.855A8 8 0 0 0 5.145 4H7.5zM4.09 4a9.3 9.3 0 0 1 .64-1.539 7 7 0 0 1 .597-.933A7.03 7.03 0 0 0 2.255 4zm-.582 3.5c.03-.877.138-1.718.312-2.5H1.674a7 7 0 0 0-.656 2.5zM4.847 5a12.5 12.5 0 0 0-.338 2.5H7.5V5zM8.5 5v2.5h2.99a12.5 12.5 0 0 0-.337-2.5zM4.51 8.5a12.5 12.5 0 0 0 .337 2.5H7.5V8.5zm3.99 0V11h2.653c.187-.765.306-1.608.338-2.5zM5.145 12q.208.58.468 1.068c.552 1.035 1.218 1.65 1.887 1.855V12zm.182 2.472a7 7 0 0 1-.597-.933A9.3 9.3 0 0 1 4.09 12H2.255a7 7 0 0 0 3.072 2.472M3.82 11a13.7 13.7 0 0 1-.312-2.5h-2.49c.062.89.291 1.733.656 2.5zm6.853 3.472A7 7 0 0 0 13.745 12H11.91a9.3 9.3 0 0 1-.64 1.539 7 7 0 0 1-.597.933M8.5 12v2.923c.67-.204 1.335-.82 1.887-1.855q.26-.487.468-1.068zm3.68-1h2.146c.365-.767.594-1.61.656-2.5h-2.49a13.7 13.7 0 0 1-.312 2.5m2.802-3.5a7 7 0 0 0-.656-2.5H12.18c.174.782.282 1.623.312 2.5zM11.27 2.461c.247.464.462.98.64 1.539h1.835a7 7 0 0 0-3.072-2.472c.218.284.418.598.597.933M10.855 4a8 8 0 0 0-.468-1.068C9.835 1.897 9.17 1.282 8.5 1.077V4z\"/>",
  "search": "<path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\"/>",
  "check2": "<path d=\"M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0\"/>",
  "arrow-right": "<path fill-rule=\"evenodd\" d=\"M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8\"/>",
  "arrow-up-right": "<path fill-rule=\"evenodd\" d=\"M14 2.5a.5.5 0 0 0-.5-.5h-6a.5.5 0 0 0 0 1h4.793L2.146 13.146a.5.5 0 0 0 .708.708L13 3.707V8.5a.5.5 0 0 0 1 0z\"/>",
  "display": "<path d=\"M0 4s0-2 2-2h12s2 0 2 2v6s0 2-2 2h-4q0 1 .25 1.5H11a.5.5 0 0 1 0 1H5a.5.5 0 0 1 0-1h.75Q6 13 6 12H2s-2 0-2-2zm1.398-.855a.76.76 0 0 0-.254.302A1.5 1.5 0 0 0 1 4.01V10c0 .325.078.502.145.602q.105.156.302.254a1.5 1.5 0 0 0 .538.143L2.01 11H14c.325 0 .502-.078.602-.145a.76.76 0 0 0 .254-.302 1.5 1.5 0 0 0 .143-.538L15 9.99V4c0-.325-.078-.502-.145-.602a.76.76 0 0 0-.302-.254A1.5 1.5 0 0 0 13.99 3H2c-.325 0-.502.078-.602.145\"/>",
  "phone": "<path d=\"M11 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zM5 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2z\"/>\n  <path d=\"M8 14a1 1 0 1 0 0-2 1 1 0 0 0 0 2\"/>",
  "keyboard": "<path d=\"M14 5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM2 4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z\"/>\n  <path d=\"M13 10.25a.25.25 0 0 1 .25-.25h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25zm0-2a.25.25 0 0 1 .25-.25h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25zm-5 0A.25.25 0 0 1 8.25 8h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5A.25.25 0 0 1 8 8.75zm2 0a.25.25 0 0 1 .25-.25h1.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-1.5a.25.25 0 0 1-.25-.25zm1 2a.25.25 0 0 1 .25-.25h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25zm-5-2A.25.25 0 0 1 6.25 8h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5A.25.25 0 0 1 6 8.75zm-2 0A.25.25 0 0 1 4.25 8h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5A.25.25 0 0 1 4 8.75zm-2 0A.25.25 0 0 1 2.25 8h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5A.25.25 0 0 1 2 8.75zm11-2a.25.25 0 0 1 .25-.25h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25zm-2 0a.25.25 0 0 1 .25-.25h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25zm-2 0A.25.25 0 0 1 9.25 6h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5A.25.25 0 0 1 9 6.75zm-2 0A.25.25 0 0 1 7.25 6h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5A.25.25 0 0 1 7 6.75zm-2 0A.25.25 0 0 1 5.25 6h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5A.25.25 0 0 1 5 6.75zm-3 0A.25.25 0 0 1 2.25 6h1.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-1.5A.25.25 0 0 1 2 6.75zm0 4a.25.25 0 0 1 .25-.25h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25zm2 0a.25.25 0 0 1 .25-.25h5.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-5.5a.25.25 0 0 1-.25-.25z\"/>",
  "mouse2": "<path d=\"M3 5.188C3 2.341 5.22 0 8 0s5 2.342 5 5.188v5.625C13 13.658 10.78 16 8 16s-5-2.342-5-5.188V5.189zm4.5-4.155C5.541 1.289 4 3.035 4 5.188V5.5h3.5zm1 0V5.5H12v-.313c0-2.152-1.541-3.898-3.5-4.154M12 6.5H4v4.313C4 13.145 5.81 15 8 15s4-1.855 4-4.188z\"/>",
  "link-45deg": "<path d=\"M4.715 6.542 3.343 7.914a3 3 0 1 0 4.243 4.243l1.828-1.829A3 3 0 0 0 8.586 5.5L8 6.086a1 1 0 0 0-.154.199 2 2 0 0 1 .861 3.337L6.88 11.45a2 2 0 1 1-2.83-2.83l.793-.792a4 4 0 0 1-.128-1.287z\"/>\n  <path d=\"M6.586 4.672A3 3 0 0 0 7.414 9.5l.775-.776a2 2 0 0 1-.896-3.346L9.12 3.55a2 2 0 1 1 2.83 2.83l-.793.792c.112.42.155.855.128 1.287l1.372-1.372a3 3 0 1 0-4.243-4.243z\"/>",
  "chevron-right": "<path fill-rule=\"evenodd\" d=\"M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708\"/>",
  "chevron-down": "<path fill-rule=\"evenodd\" d=\"M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708\"/>",
  "arrow-counterclockwise": "<path fill-rule=\"evenodd\" d=\"M8 3a5 5 0 1 1-4.546 2.914.5.5 0 0 0-.908-.417A6 6 0 1 0 8 2z\"/>\n  <path d=\"M8 4.466V.534a.25.25 0 0 0-.41-.192L5.23 2.308a.25.25 0 0 0 0 .384l2.36 1.966A.25.25 0 0 0 8 4.466\"/>",
  "columns-gap": "<path d=\"M6 1v3H1V1zM1 0a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V1a1 1 0 0 0-1-1zm14 12v3h-5v-3zm-5-1a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1zM6 8v7H1V8zM1 7a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1zm14-6v7h-5V1zm-5-1a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V1a1 1 0 0 0-1-1z\"/>",
  "grid": "<path d=\"M1 2.5A1.5 1.5 0 0 1 2.5 1h3A1.5 1.5 0 0 1 7 2.5v3A1.5 1.5 0 0 1 5.5 7h-3A1.5 1.5 0 0 1 1 5.5zM2.5 2a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zm6.5.5A1.5 1.5 0 0 1 10.5 1h3A1.5 1.5 0 0 1 15 2.5v3A1.5 1.5 0 0 1 13.5 7h-3A1.5 1.5 0 0 1 9 5.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zM1 10.5A1.5 1.5 0 0 1 2.5 9h3A1.5 1.5 0 0 1 7 10.5v3A1.5 1.5 0 0 1 5.5 15h-3A1.5 1.5 0 0 1 1 13.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zm6.5.5A1.5 1.5 0 0 1 10.5 9h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 13.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5z\"/>",
  "book": "<path d=\"M1 2.828c.885-.37 2.154-.769 3.388-.893 1.33-.134 2.458.063 3.112.752v9.746c-.935-.53-2.12-.603-3.213-.493-1.18.12-2.37.461-3.287.811zm7.5-.141c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.877a.5.5 0 0 0 .78 0c.633-.79 1.814-1.019 3.222-.877 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.809 8.985.936 8 1.783\"/>",
  "compass": "<path d=\"M8 16.016a7.5 7.5 0 0 0 1.962-14.74A1 1 0 0 0 9 0H7a1 1 0 0 0-.962 1.276A7.5 7.5 0 0 0 8 16.016m6.5-7.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0\"/>\n  <path d=\"m6.94 7.44 4.95-2.83-2.83 4.95-4.949 2.83 2.828-4.95z\"/>",
  "hand-index-thumb": "<path d=\"M6.75 1a.75.75 0 0 1 .75.75V8a.5.5 0 0 0 1 0V5.467l.086-.004c.317-.012.637-.008.816.027.134.027.294.096.448.182.077.042.15.147.15.314V8a.5.5 0 0 0 1 0V6.435l.106-.01c.316-.024.584-.01.708.04.118.046.3.207.486.43.081.096.15.19.2.259V8.5a.5.5 0 1 0 1 0v-1h.342a1 1 0 0 1 .995 1.1l-.271 2.715a2.5 2.5 0 0 1-.317.991l-1.395 2.442a.5.5 0 0 1-.434.252H6.118a.5.5 0 0 1-.447-.276l-1.232-2.465-2.512-4.185a.517.517 0 0 1 .809-.631l2.41 2.41A.5.5 0 0 0 6 9.5V1.75A.75.75 0 0 1 6.75 1M8.5 4.466V1.75a1.75 1.75 0 1 0-3.5 0v6.543L3.443 6.736A1.517 1.517 0 0 0 1.07 8.588l2.491 4.153 1.215 2.43A1.5 1.5 0 0 0 6.118 16h6.302a1.5 1.5 0 0 0 1.302-.756l1.395-2.441a3.5 3.5 0 0 0 .444-1.389l.271-2.715a2 2 0 0 0-1.99-2.199h-.581a5 5 0 0 0-.195-.248c-.191-.229-.51-.568-.88-.716-.364-.146-.846-.132-1.158-.108l-.132.012a1.26 1.26 0 0 0-.56-.642 2.6 2.6 0 0 0-.738-.288c-.31-.062-.739-.058-1.05-.046zm2.094 2.025\"/>",
  "fonts": "<path d=\"M12.258 3h-8.51l-.083 2.46h.479c.26-1.544.758-1.783 2.693-1.845l.424-.013v7.827c0 .663-.144.82-1.3.923v.52h4.082v-.52c-1.162-.103-1.306-.26-1.306-.923V3.602l.431.013c1.934.062 2.434.301 2.693 1.846h.479z\"/>",
  "layers": "<path d=\"M8.235 1.559a.5.5 0 0 0-.47 0l-7.5 4a.5.5 0 0 0 0 .882L3.188 8 .264 9.559a.5.5 0 0 0 0 .882l7.5 4a.5.5 0 0 0 .47 0l7.5-4a.5.5 0 0 0 0-.882L12.813 8l2.922-1.559a.5.5 0 0 0 0-.882zm3.515 7.008L14.438 10 8 13.433 1.562 10 4.25 8.567l3.515 1.874a.5.5 0 0 0 .47 0zM8 9.433 1.562 6 8 2.567 14.438 6z\"/>",
  "layout-text-window-reverse": "<path d=\"M13 6.5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h5a.5.5 0 0 0 .5-.5m0 3a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h5a.5.5 0 0 0 .5-.5m-.5 2.5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1 0-1z\"/>\n  <path d=\"M14 0a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2zM2 1a1 1 0 0 0-1 1v1h14V2a1 1 0 0 0-1-1zM1 4v10a1 1 0 0 0 1 1h2V4zm4 0v11h9a1 1 0 0 0 1-1V4z\"/>",
  "arrows-expand-vertical": "<path d=\"M8 15a.5.5 0 0 1-.5-.5v-13a.5.5 0 0 1 1 0v13a.5.5 0 0 1-.5.5M.146 8.354a.5.5 0 0 1 0-.708l2-2a.5.5 0 1 1 .708.708L1.707 7.5H5.5a.5.5 0 0 1 0 1H1.707l1.147 1.146a.5.5 0 0 1-.708.708zM10 8a.5.5 0 0 1 .5-.5h3.793l-1.147-1.146a.5.5 0 0 1 .708-.708l2 2a.5.5 0 0 1 0 .708l-2 2a.5.5 0 0 1-.708-.708L14.293 8.5H10.5A.5.5 0 0 1 10 8\"/>",
  "arrows-expand": "<path fill-rule=\"evenodd\" d=\"M1 8a.5.5 0 0 1 .5-.5h13a.5.5 0 0 1 0 1h-13A.5.5 0 0 1 1 8M7.646.146a.5.5 0 0 1 .708 0l2 2a.5.5 0 0 1-.708.708L8.5 1.707V5.5a.5.5 0 0 1-1 0V1.707L6.354 2.854a.5.5 0 1 1-.708-.708zM8 10a.5.5 0 0 1 .5.5v3.793l1.146-1.147a.5.5 0 0 1 .708.708l-2 2a.5.5 0 0 1-.708 0l-2-2a.5.5 0 0 1 .708-.708L7.5 14.293V10.5A.5.5 0 0 1 8 10\"/>"
};

function ic(name,n=18) {
  return `<svg aria-hidden="true" focusable="false" class="bi bi-${name}" width="${n}" height="${n}" fill="currentColor" viewBox="0 0 16 16">${icons[name]}</svg>`;
}
const actKeys={globe:['言語を選択','Select language'],nav:['メニュー','Menu'],aside:['更新情報','Updates']};
function face(id,lang=0) {
  if(id==='globe')return ic('globe',21.6);
  if(id==='nav'||id==='aside')return '<span class="hamb" aria-hidden="true"><i></i></span>';
  return (id==='search'?ic('search',16):'')+navItems[id][lang];
}
function control(id,{current=false,lang=0,phase='',still=false,uid='',pick=false}={}) {
  const action=actKeys[id];
  const tag=still?'span':action||pick?'button':'a';
  const look=Array.from(phase==='free'?'':phase).join(' ');
  let attrs='';
  if(pick)attrs=`type="button" aria-label="${(action||navItems[id])[lang]}を比較"`;
  else if (!still) attrs=action?
    `type="button" aria-label="${action[lang]}" aria-controls="${uid}${id}" aria-expanded="false"`:
    `href="${link('preview',{current:id})}"${current?' aria-current="page"':''}`;
  return `<${tag} class="item ${action?'icon':'text-link'} ${current?(action?'opened':'here'):''} ${look}" data-id="${id}" ${attrs}><span class="ink">${face(id,lang)}</span></${tag}>`;
}
function navLinks(lang,uid,pick=false) {
  return Object.keys(navItems).map(id=>
    (id==='story'||id==='login'?'<span class="divider" aria-hidden="true"></span>':'')+
    control(id,{lang,uid,pick,current:id===s.current})
  ).join('');
}
function example(n,uid) {
  const phone=s.size==='phone', en=s.en, lang=Number(en);
  const icon=id=>control(id,{lang,uid});
  return `<section class="example">
    <div class="cap"><h2><span class="code">${variants[n].code}</span>${variants[n].name}</h2>
      <span>${n===0?'基準':phone?'スマホ':'PC'}<span class="extra">　/　${phone?'390pxまで':'1,101px以上'}</span></span>
    </div>
    <div class="viewport">
    <div class="stage sample v${n} ${phone?'phone':'pc'}" data-uid="${uid}" lang="${en?'en':'ja'}">
      <div class="sky">
        <div class="rail">
          ${phone?icon('aside'):''}
          <a class="brand" data-go="home" href="${link('preview',{current:'home'})}">Eternalia</a>
          ${phone?'':`<nav aria-label="${en?'Main menu':'主メニュー'}" class="links">${navLinks(lang,uid)}</nav>`}
          <div class="langwrap">
            ${icon('globe')}
            <div class="pop" id="${uid}globe" hidden role="group" aria-label="${actKeys.globe[lang]}">
              ${['日本語','English'].map((v,i)=>`<button data-lang="${i}" aria-pressed="${lang===i}" lang="${i?'en':'ja'}">${v}${i===lang?ic('check2'):''}</button>`).join('')}
            </div>
          </div>
          ${phone?icon('nav'):''}
        </div>
      </div>
      ${phone?`<div class="scrim" hidden></div>
        <nav class="drawer right" id="${uid}nav" aria-label="${actKeys.nav[lang]}" hidden>${navLinks(lang,uid)}</nav>
        <aside class="drawer left" id="${uid}aside" aria-label="${actKeys.aside[lang]}" hidden>
          <b>${actKeys.aside[lang]}</b>
          ${['story','settings','dict'].map((id,i)=>`<button data-go="${id}"><small>${navItems[id][lang]}</small>${chapters[id][lang]}</button>`).join('')}
        </aside>`:''}
      <div class="context"></div>
    </div></div>
  </section>`;
}
const chapters={
  home:['作品を読む','Read a story'],series:['遠い灯の記録','Distant Lights'],
  story:['第一章　霧の向こう','Chapter I　Beyond the Mist'],settings:['潮待ちの港','Tidehaven'],
  dict:['灯台守','Lighthouse keeper'],timeline:['港の開かれた年','The founding of the port'],
  search:['シリーズ内を検索','Search this series'],login:['ログイン','Log in']
};
function storyContent() {
  const lang=Number(s.en), title=navItems[s.current][lang];
  const sentence={
    story:['海霧が晴れると、遠くの岬に灯がひとつ見えた。','As the sea mist lifted, a single light appeared on the distant cape.'],
    settings:['入江を見下ろす小さな灯台と、石造りの桟橋がある。','A little lighthouse overlooks the cove and a stone pier.'],
    dict:['灯台の明かりを守り、船乗りに航路を示す人。','A person who tends a lighthouse.'],
    timeline:['島と本土を結ぶ最初の定期船が就航した。','The first ferry sailed between the island and the mainland.'],
    login:['ここでは画面の切替のみ確認できます。','This sample only demonstrates navigation.']
  }[s.current]||chapters.story;
  return `<div class="paper"><span>${title}</span>
    <h3>${chapters[s.current][lang]}</h3>
    ${s.current==='search'?`<input type="search" class="query" aria-label="${title}" placeholder="${s.en?'Search titles':'見本の題名を検索'}"><div class="matches">${matches('')}</div>`:`<p>${sentence[lang]}</p>`}
  </div>`;
}
function matches(term){
  const lang=Number(s.en);
  return ['story','settings','dict','timeline'].filter(k=>chapters[k][lang].toLowerCase().includes(term.trim().toLowerCase()))
    .map(k=>`<button data-go="${k}">${chapters[k][lang]}${ic('chevron-right',13)}</button>`).join('')||(s.en?'No results':'該当する見本はありません');
}
function highlight(stage) {
  stage.querySelectorAll('[data-pinned]').forEach(el=>{
    el.classList.remove('h','p','f');
    delete el.dataset.pinned;
  });
  if(s.phase==='free'||(stage.dataset.open&&!stage.dataset.simulated) || stage.querySelector('.item.point,.item:focus-visible,.brand:focus-visible,.item:active'))return;
  const el=stage.querySelector(`.rail [data-id="${s.target}"]`);
  if(el) {
    el.classList.add(...s.phase);
    el.dataset.pinned='';
  }
}
function alignStage(stage) {
  const outer=stage.parentElement;
  if(outer.scrollWidth<=outer.clientWidth)return;
  const el=stage.querySelector(`.rail [data-id="${s.target}"]`);
  if(!el)return;
  const a=el.getBoundingClientRect(), v=outer.getBoundingClientRect();
  let shift=a.x+a.width/2-(v.x+v.width/2);
  // Show a complete group on a narrow screen instead of starting midway through a label.
  if(['story','settings','dict','timeline'].includes(s.target)){
    const bounds=id=>stage.querySelector(`.rail [data-id="${id}"] .ink`).getBoundingClientRect();
    const left=bounds('story').left, right=bounds('timeline').right;
    if(right-left+12<v.width){
      const gap=bounds('series').right+4;
      const middle=(left+right-v.width)/2;
      const from=right-bounds('home').left+32<=v.width?bounds('home').left-14:
        right-bounds('series').left+28<=v.width?bounds('series').left-12:Math.max(middle,gap);
      shift=(right-stage.getBoundingClientRect().left+20<v.width?stage.getBoundingClientRect().left:from)-v.x;
    }
  }
  if(['home','series'].includes(s.target))shift=stage.getBoundingClientRect().left-v.left;
  if(['login','globe','search'].includes(s.target))shift=stage.getBoundingClientRect().right-v.right;
  outer.scrollLeft+=shift;
}
function refreshCurrent(){
  document.querySelectorAll('.stage').forEach(stage=>{
    stage.querySelectorAll('.text-link').forEach(item=>{
      const here=item.dataset.id===s.current;
      item.classList.toggle('here',here);
      if(here)item.setAttribute('aria-current','page');
      else item.removeAttribute('aria-current');
    });
    stage.querySelector('.context').innerHTML=storyContent();
    highlight(stage);
  });
}
function closeLayer(stage,restore=false){
  const id=stage?.dataset.open;
  if(!id)return;
  const trigger=stage.querySelector(`[data-id="${id}"]`);
  const pane=document.getElementById(trigger.getAttribute('aria-controls'));
  pane.hidden=true;
  pane.querySelectorAll('.point').forEach(el=>el.classList.remove('point'));
  trigger.setAttribute('aria-expanded','false');
  stage.querySelectorAll('[inert]').forEach(el=>el.inert=false);
  if(stage.querySelector('.scrim'))stage.querySelector('.scrim').hidden=true;
  delete stage.dataset.open;
  if(stage.dataset.simulated){
    delete stage.dataset.simulated;
    if(s.expanded){
      s.expanded=false;
      if($('#expand'))$('#expand').checked=false;
      syncLocation();
      document.querySelectorAll('.stage[data-simulated]').forEach(other=>closeLayer(other));
    }
  }
  if(restore)trigger.focus({preventScroll:true});
  highlight(stage);
}
function openLayer(stage,trigger,simulated=false) {
  const id=trigger.dataset.id;
  const wasOpen=stage.dataset.open===id;
  closeLayer(stage,wasOpen);
  if(wasOpen)return;
  const pane=document.getElementById(trigger.getAttribute('aria-controls'));
  pane.hidden=false;
  stage.dataset.open=id;
  if(simulated)stage.dataset.simulated="true";
  trigger.setAttribute('aria-expanded','true');
  if(id!=='globe'){
    stage.querySelector('.scrim').hidden=false;
    stage.querySelectorAll('.brand,.icon,.context').forEach(el=>el.inert=el!==trigger);
  }
  highlight(stage);
  if(!simulated)pane.querySelector('a,button')?.focus({preventScroll:true});
}
function wire(stage) {
  const paint=()=>highlight(stage);
  const sync=()=>requestAnimationFrame(()=>{
    if(!stage.dataset.simulated&&!stage.contains(document.activeElement))closeLayer(stage);
    paint();
  });
  stage.addEventListener('pointerover',e=>{
    const el=e.target.closest('.item');
    if(!el||e.pointerType==='touch'||el.closest('[inert]'))return;
    el.classList.add('point');
    paint();
  });
  stage.addEventListener('pointerout',e=>{
    const el=e.target.closest('.item');
    if(el&&!el.contains(e.relatedTarget)){el.classList.remove('point');paint();}
  });
  stage.addEventListener('pointerdown',()=>requestAnimationFrame(paint));
  stage.addEventListener('pointerup',sync);
  stage.addEventListener('pointercancel',()=>{
    stage.querySelectorAll('.point').forEach(el=>el.classList.remove('point'));
    sync();
  });
  stage.addEventListener('focusin',e=>{
    const id=stage.dataset.open;
    if(id==='globe'&&!e.target.closest('.langwrap'))closeLayer(stage);
    paint();
  });
  stage.addEventListener('focusout',sync);
  stage.addEventListener('input',e=>{
    if(e.target.matches('.query'))stage.querySelector('.matches').innerHTML=matches(e.target.value);
  });
  stage.addEventListener('keydown',e=>{
    if(!stage.dataset.open)return;
    if(e.key==='Escape'){e.preventDefault();closeLayer(stage,true);}
    if(e.key==='Tab'&&stage.dataset.open!=='globe'){
      const nodes=Array.from(stage.querySelectorAll('.icon[aria-expanded="true"],.drawer:not([hidden]) :is(a,button)'));
      const idx=nodes.indexOf(document.activeElement);
      e.preventDefault();
      nodes[(idx+(e.shiftKey?-1:1)+nodes.length)%nodes.length].focus();
    }
  });
  stage.addEventListener('click',e=>{
    const el=e.target.closest('.item, [data-go], [data-lang], .scrim');
    if(!el)return;
    if(e.ctrlKey||e.metaKey||e.shiftKey)return;
    e.preventDefault();
    if(el.matches('.scrim'))return closeLayer(stage,true);
    if(el.matches('.icon'))return openLayer(stage,el);
    if(el.matches('[data-lang]')){
      const uid=stage.dataset.uid;
      closeLayer(stage);
      s.en=Boolean(Number(el.dataset.lang));
      syncLocation();
      render();
      const same=document.querySelector(`[data-uid="${uid}"]`);
      const button=same.querySelector('.icon[data-id="globe"]');
      button.focus({preventScroll:true});
      if(button.getBoundingClientRect().right>same.parentElement.getBoundingClientRect().right)same.parentElement.scrollLeft=same.scrollWidth;
      return;
    }
    closeLayer(stage,true);
    s.current=el.dataset.go||el.dataset.id;
    syncLocation();
    refreshCurrent();
    updateHint();
  });
  paint();
  alignStage(stage);
}
