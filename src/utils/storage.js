const BLOGS_KEY = "blogai_blogs";

export function getBlogs() {
	try {
		const blogs = JSON.parse(localStorage.getItem(BLOGS_KEY) || "[]");
		return Array.isArray(blogs) ? blogs : [];
	} catch {
		return [];
	}
}

export function saveBlog(blog) {
	const blogs = getBlogs();
	const saved = {
		id: blog.id || Date.now(),
		title: blog.title || blog.topic || "Untitled blog",
		content: blog.content || "",
		topic: blog.topic || "",
		keywords: blog.keywords || "",
		tone: blog.tone || "Professional",
		length: blog.length || "Medium",
		contentType: blog.contentType || blog.type || "Blog Post",
		createdDate: blog.createdDate || blog.date || new Date().toISOString(),
		wordCount: blog.wordCount || (blog.content || "").trim().split(/\s+/).filter(Boolean).length,
	};
	const next = [saved, ...blogs.filter((item) => item.id !== saved.id)];
	localStorage.setItem(BLOGS_KEY, JSON.stringify(next));
	return saved;
}

export function deleteBlog(id) {
	const next = getBlogs().filter((blog) => blog.id !== id);
	localStorage.setItem(BLOGS_KEY, JSON.stringify(next));
	return next;
}

export function clearBlogs() {
	localStorage.removeItem(BLOGS_KEY);
}
