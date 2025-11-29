/// <reference lib="webworker" />
const sw = self as unknown as ServiceWorkerGlobalScope;

const staticCacheName = "static-site-v1";
const dynamicCacheName = "dynamic-site-v1";

const ASSETS: string[] = [
	"/",
	"/index.html",
	"/src/index.jsx",
	"/src/shared/assets",
	"/src/index.css",
];

sw.addEventListener("install", (event: ExtendableEvent) => {
	event.waitUntil(
		caches
			.open(staticCacheName)
			.then((cache: Cache) => cache.addAll(ASSETS))
	);
});

sw.addEventListener("activate", (event: ExtendableEvent) => {
	event.waitUntil(
		caches
			.keys()
			.then((keys: string[]) =>
				Promise.all(
					keys
						.filter(
							(key: string) =>
								key !== staticCacheName &&
								key !== dynamicCacheName
						)
						.map((key: string) => caches.delete(key))
				)
			)
	);
});

async function cacheFirstStrategy(request: Request): Promise<Response> {
	const cache = await caches.open(dynamicCacheName);
	const cachedResponse = await caches.match(request);

	if (cachedResponse) {
		return cachedResponse;
	}

	try {
		const response = await fetch(request);
		if (request.method === "GET") {
			await cache.put(request, response.clone());
		}
		return response;
	} catch (error) {
		return new Response("Network error occurred", {
			status: 408,
			headers: { "Content-Type": "text/plain" },
		});
	}
}

sw.addEventListener("fetch", (event: FetchEvent) => {
	event.respondWith(cacheFirstStrategy(event.request));
});
