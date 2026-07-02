# React + Web Components Integration Guide

This repository demonstrates three different strategies for listening to Custom Events emitted by Web Components inside a React application. 

### Why is this needed?
Before React 19, React's Synthetic Event system did not natively understand custom events fired by Web Components. We must use specific patterns to bridge the gap between the native DOM and React's state management.

---

### Comparison of Approaches

| Method | Best For... | Performance | Maintenance / DX | Requirements |
| :--- | :--- | :--- | :--- | :--- |
| **1. React 19 Native** | Future-proofing & ultimate simplicity. | Excellent | Excellent | **Must be on React 19.** |
| **2. Event Delegation**| Massive, dynamic lists of web components. | The Best | Moderate | Web Component events must use `bubbles: true`. |
| **3. React Wrapper** | Standardizing the codebase in older React. | Good | Excellent | Requires creating wrapper files. |

### 1. React 19 Native (`/1-react-19-native`)
React 19 natively supports Web Components. You can attach event listeners directly using standard HTML props (e.g., `oninput-changed={handler}`). No `useRef` required.

### 2. Event Delegation (`/2-event-delegation`)
Attaches a single `useRef` and `addEventListener` to a parent `div`. It relies on events bubbling up the DOM. Highly memory efficient, but requires Web Components to be configured to allow event bubbling and Shadow DOM piercing (`composed: true`).

### 3. React Wrapper (`/3-react-wrapper`)
Hides the `useRef` and `useEffect` boilerplate inside a reusable React component. Offers the best Developer Experience (DX) for older React versions, as the rest of the app can treat it like a normal React component.