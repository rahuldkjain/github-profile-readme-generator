import { describe, expect, it } from 'vitest';
import { generateMarkdown } from '@/lib/markdown-generator';

describe('generateMarkdown', () => {
  it('keeps English output as the default', () => {
    const markdown = generateMarkdown({
      profile: { title: 'Ada', currentWork: 'ML tooling' },
      links: {},
      social: {},
      support: {},
      skills: {},
    });

    expect(markdown).toContain("# Hi 👋, I'm Ada");
    expect(markdown).toContain("I'm currently working on");
    expect(markdown).toBe("# Hi 👋, I'm Ada\n\n- 🔭 I'm currently working on **ML tooling**\n\n");
  });

  it('localizes generated labels while preserving entered content and links', () => {
    const markdown = generateMarkdown({
      profile: {
        readmeLanguage: 'zh-CN',
        title: '小明',
        currentWork: '训练一个 LoRA 模型',
        currentLearn: '模型评估',
        collaborateOn: '开源工具',
        helpWith: '前端设计',
        ama: 'LoRA',
        contact: 'demo@example.com',
        funFact: '喜欢写测试',
      },
      links: {
        portfolio: 'https://example.com/projects',
        blog: 'https://example.com/blog',
        resume: 'https://example.com/resume',
      },
      social: { github: 'example-user' },
      support: { buyMeACoffee: 'example-user' },
      skills: { python: true },
    });

    expect(markdown).toContain('# 你好 👋，我是 小明');
    expect(markdown).toContain('🔭 我目前正在做 **训练一个 LoRA 模型**');
    expect(markdown).toContain('🌱 我目前正在学习 **模型评估**');
    expect(markdown).toContain('👯 我希望合作的方向 **开源工具**');
    expect(markdown).toContain('🤝 我正在寻求帮助的主题 **前端设计**');
    expect(markdown).toContain('💬 欢迎和我交流 **LoRA**');
    expect(markdown).toContain('📫 联系我 **demo@example.com**');
    expect(markdown).toContain('⚡ 关于我的一件趣事 **喜欢写测试**');
    expect(markdown).toContain('👨‍💻 我的项目集');
    expect(markdown).toContain('📝 我经常在这里写文章');
    expect(markdown).toContain('📄 了解我的经历');
    expect(markdown).toContain('<h3 align="left">联系我</h3>');
    expect(markdown).toContain('<h3 align="left">语言与工具</h3>');
    expect(markdown).toContain('<h3 align="left">支持我</h3>');
    expect(markdown).toContain('https://example.com/projects');
    expect(markdown).toContain('https://example.com/blog');
    expect(markdown).toContain('https://example.com/resume');
    expect(markdown).toContain('https://github.com/example-user');
    expect(markdown).toContain('训练一个 LoRA 模型');
  });
});
