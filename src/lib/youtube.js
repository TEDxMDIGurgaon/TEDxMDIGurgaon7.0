// Loads the YouTube IFrame API once and resolves with window.YT.
let apiPromise

export function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT)
  if (!apiPromise) {
    apiPromise = new Promise((resolve, reject) => {
      const previous = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => {
        previous?.()
        resolve(window.YT)
      }
      const script = document.createElement('script')
      script.src = 'https://www.youtube.com/iframe_api'
      script.async = true
      script.onerror = () => {
        apiPromise = null
        reject(new Error('YouTube API failed to load'))
      }
      document.head.appendChild(script)
    })
  }
  return apiPromise
}

export const embedUrl = (id, params = {}) => {
  const query = new URLSearchParams({ playsinline: 1, rel: 0, modestbranding: 1, iv_load_policy: 3, ...params })
  return `https://www.youtube-nocookie.com/embed/${id}?${query}`
}
