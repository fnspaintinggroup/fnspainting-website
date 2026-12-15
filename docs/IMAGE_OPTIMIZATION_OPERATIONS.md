# Image URL and replacement guidance

## Keep the quality allowlist narrow

The current pages use the default Next.js image quality of 75. Keep the `images.qualities` list in `next.config.mjs` at `[75]` unless an approved page change demonstrates a need for another quality. This leaves current image URLs at `q=75` and rejects other direct optimizer quality values.

## Replace local public photos with a new path

Keep existing source/customer originals and published photo files. When a published photo changes, add the new approved derivative under a new unique filename, update its code/data reference to the new path, and deploy that change. Do not overwrite an existing published photo path as the routine replacement method.

Vercel keys optimized local images using the request parameters and the source image content hash. Redeploying alone does not clear the old cache entry; local images can remain cached on the Vercel CDN for up to 31 days. A new filename makes the updated source path explicit. Previous cache objects can remain until their expiry, so this workflow does not claim immediate storage reclamation or refund of already-counted transformations.

## Sanity images

The code currently defines a Sanity image URL helper, but no current component calls it; the `next/image` sources in the current app resolve to local `public` assets. If Sanity images are introduced, keep URLs tied to the Sanity asset ID/content hash and update the source reference when a new image is uploaded. Avoid time-based or request-specific query parameters. Check the upstream `Cache-Control` header before changing `minimumCacheTTL`; Vercel uses the larger of upstream `max-age` and `minimumCacheTTL` for remote images.

Do not add `minimumCacheTTL` solely to extend local public image caching. Vercel documents local images separately with an up-to-31-day CDN lifetime. The current repository has no `.vercel/output/config.json`, so an exact prior Vercel Build Output config is not available in this checkout.

## Reference

- [Vercel image cache keys and expiration](https://vercel.com/docs/image-optimization#local-images-cache-key)
- [Vercel image usage and cost guidance](https://vercel.com/docs/image-optimization/managing-image-optimization-costs)
- [Next.js 15 image configuration](https://nextjs.org/docs/15/app/api-reference/config/next-config-js/images)