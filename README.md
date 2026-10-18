# yoursunny summer host - Unhelpful Support

[yoursunny summer host](https://yoursunny.com/p/summer-host/) is a fictional web hosting service for entertainment purpose.
This codebase is an LLM-based unhelpful support agent for this hosting provider.

## Usage

1. Install [llama.cpp](https://llama.app/)
2. Download [Gemma 4 E4B](https://huggingface.co/unsloth/gemma-4-E4B-it-GGUF)
3. Paste the [system prompt](system.md)

Suggested command:

```bash
llama serve -t 3 -c 4096 -hf unsloth/gemma-4-E4B-it-GGUF:Q4_K_XL
```
