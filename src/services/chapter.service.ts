// services/chapter.service.ts
import { JSDOM } from "jsdom";
import type { ChapterContent } from "@/types/chapter.types";

export class ChapterService {
  static async fetchChapter(novel: string, chapter: string): Promise<Response> {
    console.log("novel: ", novel);
    console.log("chapter: ", chapter);

    return fetch(`https://truyencom.com/${novel}/chuong-${chapter}.html`, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
      },
      // @ts-ignore - Next.js specific fetch option
      next: { revalidate: 3600 }, // Revalidate every hour
    });
  }

  static parseContent(html: string): ChapterContent {
    if (!html?.trim()) {
      throw new Error("Invalid HTML content provided");
    }

    const dom = new JSDOM(html);
    const document = dom.window.document;

    console.log("document title: ", document.title);
    console.log("document HTML length: ", html.length);

    // Check if this is actually a chapter page or a redirect to homepage
    const isHomepage =
      document.title.includes("Trang đọc truyện online") ||
      (document.title.includes("truyencom.com") &&
        !document.title.includes("Chương"));

    if (isHomepage) {
      throw new Error(
        "Chapter not found - URL redirected to homepage. The chapter may not exist."
      );
    }

    // Debug: Check what elements are available
    const allDivs = document.querySelectorAll("div");
    const divsWithClass = Array.from(allDivs).filter((div) => div.className);
    const divsWithId = Array.from(allDivs).filter((div) => div.id);

    console.log("Total divs found:", allDivs.length);
    console.log("Divs with classes:", divsWithClass.length);
    console.log("Divs with IDs:", divsWithId.length);

    // Log some common selectors
    const commonSelectors = [
      "#chapter-c",
      ".chapter-c",
      "#chapter-big-container",
      ".chapter",
      ".content",
      ".story-detail-content",
      ".chapter-content",
    ];

    commonSelectors.forEach((selector) => {
      const element = document.querySelector(selector);
      if (element) {
        console.log(
          `Found ${selector}:`,
          element.tagName,
          element.className || element.id
        );
      } else {
        console.log(`NOT Found: ${selector}`);
      }
    });

    // Remove unwanted elements first
    const elementsToRemove: Element[] = [
      ...Array.from(document.getElementsByTagName("script")),
      ...Array.from(document.getElementsByClassName("ads")),
      ...Array.from(document.querySelectorAll(".advertisement")),
      ...Array.from(document.querySelectorAll("[data-ad]")),
    ];

    elementsToRemove.forEach((element) => element.remove());

    // Extract title
    const titleElement = document.querySelector(".chapter-title");
    const title = titleElement?.textContent?.trim() || "";
    console.log("Extracted title:", title);

    // Extract content with priority selector for chapter-c
    const contentElement =
      document.querySelector("#chapter-c.chapter-c") || // Both id and class
      document.querySelector("#chapter-c") || // Just id
      document.querySelector(".chapter-c"); // Just class

    if (!contentElement) {
      // Try alternative selectors if chapter-c is not found
      const alternativeSelectors = [
        ".chapter .content",
        ".story-detail-content",
        ".chapter-content",
        "#chapter-big-container .chapter",
        ".chapter",
      ];

      let foundElement = null;
      for (const selector of alternativeSelectors) {
        foundElement = document.querySelector(selector);
        if (foundElement) {
          console.log(`Using alternative selector: ${selector}`);
          break;
        }
      }

      if (!foundElement) {
        // Final debug: show what's actually in the HTML
        console.log("=== HTML STRUCTURE DEBUG ===");
        const bodyContent =
          document.body?.innerHTML?.substring(0, 1000) || "No body found";
        console.log("Body content (first 1000 chars):", bodyContent);

        throw new Error(
          "Chapter content not found - missing .chapter-c or #chapter-c element and no alternative selectors matched"
        );
      }

      // Use the alternative element found
      const altContentElement = foundElement;
      console.log(
        "Using alternative contentElement:",
        altContentElement.tagName,
        altContentElement.className
      );

      // Try to find the actual content within the alternative element
      const innerContent =
        altContentElement.querySelector("#chapter-c") ||
        altContentElement.querySelector(".chapter-c") ||
        altContentElement;

      const rawContent = innerContent.innerHTML || "";

      if (!rawContent.trim()) {
        throw new Error("Chapter content is empty in alternative element");
      }

      console.log("Alternative rawContent length:", rawContent.length);
      const cleanContent = this.cleanChapterContent(rawContent);

      return {
        title,
        content: cleanContent,
      };
    }

    console.log(
      "contentElement found:",
      contentElement.tagName,
      contentElement.className
    );

    // Get clean text content while preserving basic structure
    const rawContent = contentElement.innerHTML || "";

    if (!rawContent.trim()) {
      throw new Error("Chapter content is empty");
    }

    console.log("rawContent length:", rawContent.length);

    // Clean and normalize content
    const cleanContent = this.cleanChapterContent(rawContent);

    return {
      title,
      content: cleanContent,
    };
  }

  private static cleanChapterContent(content: string): string {
    return (
      content
        // Remove empty paragraphs and divs
        .replace(/<p[^>]*>\s*<\/p>/gi, "")
        .replace(/<div[^>]*>\s*<\/div>/gi, "")
        // Remove extra whitespace but preserve line breaks
        .replace(/\s*\n\s*/g, "\n")
        .replace(/[ \t]+/g, " ")
        // Remove any remaining script or style tags
        .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
        // Clean up multiple consecutive line breaks
        .replace(/\n{3,}/g, "\n\n")
        .trim()
    );
  }
}
