import os
import base64
import time
from openai import OpenAI

client = OpenAI(api_key=os.environ["OPENAI_API_KEY"])

SLIDES_DIR = "public/slides"
os.makedirs(SLIDES_DIR, exist_ok=True)

use_cases = [
    {
        "id": 1,
        "title": "Product Mockups",
        "subtitle": "E-commerce ready product shots from text",
        "prompt": "A sleek minimalist perfume bottle with a gold cap on a pure white background, professional e-commerce product photography, studio lighting, ultra high resolution, photorealistic"
    },
    {
        "id": 2,
        "title": "Image Editing & Inpainting",
        "subtitle": "Swap backgrounds, remove objects, add elements",
        "prompt": "A cozy living room with large windows overlooking a snowy mountain landscape, warm interior lighting, modern furniture, photorealistic, architectural photography"
    },
    {
        "id": 3,
        "title": "Brand Asset Creation",
        "subtitle": "Logos, banners, and social media graphics",
        "prompt": "A modern tech startup logo design, minimalist geometric icon of an abstract bird made of triangles, clean flat design, deep navy blue and electric gold colors, white background, vector style"
    },
    {
        "id": 4,
        "title": "UI/UX Wireframe to Mockup",
        "subtitle": "Rough sketches into polished app interfaces",
        "prompt": "A polished mobile banking app interface on an iPhone 16, clean modern UI design with dark mode, dashboard showing spending charts, card balance, and recent transactions, flat design, high fidelity mockup"
    },
    {
        "id": 5,
        "title": "Ad Creative Generation",
        "subtitle": "Multiple ad variants rapidly produced",
        "prompt": "A vibrant social media advertisement for a premium running shoe, dynamic action shot of a shoe mid-flight against a gradient orange and red background, bold typography saying 'RUN YOUR WORLD', modern sporty design"
    },
    {
        "id": 6,
        "title": "Storyboarding",
        "subtitle": "Sequential scene illustrations for video scripts",
        "prompt": "A cinematic storyboard panel showing a lone astronaut standing on a red rocky planet surface, looking up at two moons in a purple sky, dramatic lighting, concept art style, detailed illustration"
    },
    {
        "id": 7,
        "title": "Real Estate Staging",
        "subtitle": "Empty rooms transformed into staged interiors",
        "prompt": "A beautifully staged luxury master bedroom, California king bed with white linen and throw pillows, mid-century modern furniture, warm ambient lighting, hardwood floors, floor-to-ceiling windows with city view, photorealistic interior design"
    },
    {
        "id": 8,
        "title": "Character Design",
        "subtitle": "Consistent game or animation characters",
        "prompt": "A charming fantasy RPG game character, a young female elf ranger with silver hair, emerald green armor with leaf motifs, holding a glowing bow, full body character art on a transparent-style background, detailed digital illustration, vibrant colors"
    },
    {
        "id": 9,
        "title": "Architecture Visualization",
        "subtitle": "Exterior and interior renders from descriptions",
        "prompt": "A stunning modern minimalist house exterior, white concrete and glass architecture, cantilevered second floor over a reflecting pool, surrounded by Japanese zen garden, golden hour lighting, photorealistic architectural render"
    },
    {
        "id": 10,
        "title": "Fashion Prototyping",
        "subtitle": "Clothing designs visualized before production",
        "prompt": "A fashion editorial photograph of a female model wearing a avant-garde structured blazer jacket in deep burgundy with oversized geometric shoulders, high-waisted wide-leg trousers, studio white background, Vogue magazine style photography"
    },
]

for uc in use_cases:
    filename = f"{SLIDES_DIR}/slide_{uc['id']:02d}.png"
    if os.path.exists(filename):
        print(f"[{uc['id']}/10] Already exists, skipping: {filename}")
        continue

    print(f"[{uc['id']}/10] Generating: {uc['title']}...")
    try:
        response = client.images.generate(
            model="gpt-image-2",
            prompt=uc["prompt"],
            size="1024x1024",
            quality="high",
            n=1
        )
        img_data = base64.b64decode(response.data[0].b64_json)
        with open(filename, "wb") as f:
            f.write(img_data)
        print(f"  Saved to {filename}")
    except Exception as e:
        print(f"  ERROR: {e}")

    time.sleep(1)

print("\nAll done!")
