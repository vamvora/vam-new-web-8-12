// Update head metadata in the published static pages without changing page content.
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..', 'primero.com');
const pages = {
  'index.html': ['Vamvora Technologies | Google Workspace & Microsoft 365 Services in Erode', 'Explore Google Workspace, Microsoft 365 and business IT support from Vamvora Technologies in Erode, Tamil Nadu. Get setup, migration and ongoing assistance.'],
  'about.html': ['About Vamvora Technologies | Business IT Solutions India', 'Meet Vamvora Technologies, an Erode-based business technology provider supporting cloud productivity, business email and IT operations in India.'],
  'contact/index.html': ['Contact Vamvora Technologies | Erode Tamil Nadu', 'Contact Vamvora Technologies in Erode, Tamil Nadu for Google Workspace, Microsoft 365 and IT support enquiries. Discuss setup, migration and ongoing support.'],
  'services/index.html': ['Business IT & Cloud Services India | Vamvora', 'Explore Google Workspace, Microsoft 365 and IT and cloud management services from Vamvora Technologies in Erode, Tamil Nadu.'],
  'services/google-workspace/index.html': ['Google Workspace Setup & Migration Services India | Vamvora', 'Explore Google Workspace setup, business email migration, licensing and renewal support from Vamvora Technologies in Erode, Tamil Nadu and across India.'],
  'services/microsoft-365/index.html': ['Microsoft 365 Business Solutions & Licensing | Vamvora', 'Get Microsoft 365 licensing guidance, business email migration, Teams setup and ongoing support from Vamvora Technologies in Tamil Nadu and across India.'],
  'services/it-cloud-management/index.html': ['IT Support & Cloud Management Services India | Vamvora', 'Vamvora Technologies provides business IT support, cloud administration and infrastructure assistance from Erode, Tamil Nadu for businesses across India.']
};
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  });
}
function escape(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}
function attribute(tag, name) {
  return tag.match(new RegExp('\\b' + name + '=["\']([^"\']*)["\']', 'i'))?.[1];
}
for (const file of walk(root).filter(file => file.endsWith('.html'))) {
  const key = path.relative(root, file).split(path.sep).join('/');
  let html = fs.readFileSync(file, 'utf8');
  const updated = html.replace(/(<head\b[^>]*>)([\s\S]*?)(<\/head>)/i, (all, open, head, close) => {
    const titleTag = head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    const descTag = (head.match(/<meta\b[^>]*>/gi) || []).find(tag => attribute(tag, 'name') === 'description');
    if (!titleTag || !descTag) throw new Error('Missing metadata: ' + key);
    const [title, description] = pages[key] || [
      titleTag[1].replace(/&amp;/g, '&'),
      (attribute(descTag, 'content') || '').replace(/&amp;/g, '&')
        .replace(/, domain and hosting management/g, '')
        .replace(/, hosting, and IT support/g, ' and IT support')
        .replace(/, domain, hosting and IT support/g, ' and IT support')
    ];
    head = head.replace(titleTag[0], '<title>' + escape(title) + '</title>');
    head = head.replace(/<meta\b[^>]*>/gi, tag => {
      const name = attribute(tag, 'name');
      const property = attribute(tag, 'property');
      const value = name === 'description' || property === 'og:description' || name === 'twitter:description' ? description
        : property === 'og:title' || name === 'twitter:title' ? title : null;
      return value === null ? tag : tag.replace(/\bcontent=["'][^"']*["']/i, 'content="' + escape(value) + '"');
    });
    head = head.replace(/(<script\b[^>]*type=["']application\/ld\+json["'][^>]*>)([\s\S]*?)(<\/script>)/gi, (match, start, json, end) => {
      const data = JSON.parse(json);
      const graph = data['@graph'] || [data];
      for (const node of graph) {
        if (node['@type'] === 'Organization') {
          node.description = 'Business technology services including Google Workspace, Microsoft 365, business email and IT support.';
        }
        if (pages[key] && (node['@type'] === 'WebPage' || node['@type'] === 'Service')) {
          node.description = description;
          node.name = title;
        }
        if (node['@type'] === 'Service' && key.startsWith('services/')) {
          node.name = ({
            'services/google-workspace/index.html': 'Google Workspace setup and migration',
            'services/microsoft-365/index.html': 'Microsoft 365 business solutions',
            'services/it-cloud-management/index.html': 'IT & Cloud Management'
          })[key] || node.name;
          node.serviceType = ({
            'services/google-workspace/index.html': 'Google Workspace setup and migration',
            'services/microsoft-365/index.html': 'Microsoft 365 licensing and deployment',
            'services/it-cloud-management/index.html': 'Business IT support and cloud management'
          })[key] || node.serviceType;
        }
      }
      return start + JSON.stringify(data).replace(/</g, '\\u003c') + end;
    });
    return open + head + close;
  });
  if (updated !== html) fs.writeFileSync(file, updated);
}
