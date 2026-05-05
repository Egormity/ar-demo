import * as tf from "@tensorflow/tfjs";
import "@tensorflow/tfjs-backend-webgl";

import { Compiler } from "./mind-ar-src/image-target/compiler.js";

function bufferToBase64(buffer) {
	const bytes = new Uint8Array(buffer);
	let binary = "";
	const chunk = 0x8000;
	for (let i = 0; i < bytes.length; i += chunk) {
		binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
	}
	return btoa(binary);
}

async function compileMindFromDataUrl(imageDataUrl, onProgress) {
	await tf.ready();
	const backend = tf.getBackend();
	if (backend !== "webgl") {
		await tf.setBackend("webgl");
		await tf.ready();
	}

	const img = new Image();
	img.decoding = "async";
	await new Promise((resolve, reject) => {
		img.onload = () => resolve();
		img.onerror = () => reject(new Error("Не удалось загрузить изображение"));
		img.src = imageDataUrl;
	});

	const compiler = new Compiler();
	await compiler.compileImageTargets([img], onProgress || (() => {}));
	const buffer = compiler.exportData();
	return bufferToBase64(buffer);
}

function postToApp(payload) {
	const json = JSON.stringify(payload);
	if (window.ReactNativeWebView?.postMessage) {
		window.ReactNativeWebView.postMessage(json);
	}
}

function parseIncoming(raw) {
	if (raw == null) return null;
	if (typeof raw === "string") {
		try {
			return JSON.parse(raw);
		} catch {
			return null;
		}
	}
	if (typeof raw === "object") return raw;
	return null;
}

async function handleCompileMessage(data) {
	if (!data || data.type !== "compile-mind" || !data.imageDataUrl) return;

	try {
		const mindBase64 = await compileMindFromDataUrl(data.imageDataUrl, p => {
			postToApp({ type: "compile-mind-progress", percent: p });
		});
		postToApp({ type: "compile-mind-result", ok: true, mindBase64 });
	} catch (e) {
		postToApp({
			type: "compile-mind-result",
			ok: false,
			error: e instanceof Error ? e.message : String(e),
		});
	}
}

function onBridgeMessage(event) {
	const data = parseIncoming(event.data);
	if (data) void handleCompileMessage(data);
}

window.addEventListener("message", onBridgeMessage);
document.addEventListener("message", onBridgeMessage);

window.compileMindFromDataUrl = compileMindFromDataUrl;

tf.ready()
	.then(() => tf.setBackend("webgl"))
	.then(() => tf.ready())
	.then(() => {
		postToApp({ type: "compile-mind-ready" });
	})
	.catch(e => {
		postToApp({
			type: "compile-mind-ready",
			error: e instanceof Error ? e.message : String(e),
		});
	});
