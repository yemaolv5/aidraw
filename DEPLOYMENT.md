# 部署指南

## 发布到 GitHub

### 1. 在GitHub上创建新仓库

1. 访问 https://github.com/new
2. 填写仓库名称，例如：`ai-draw-guess`
3. 选择 Public（公开）或 Private（私有）
4. **不要**勾选 "Initialize this repository with a README"
5. 点击 "Create repository"

### 2. 推送代码到GitHub

在项目目录执行以下命令（替换 `YOUR_USERNAME` 为你的GitHub用户名）：

```bash
cd D:/ycqclaudePro/ai-draw-guess
git remote add origin https://github.com/YOUR_USERNAME/ai-draw-guess.git
git branch -M main
git push -u origin main
```

---

## 部署到 Vercel

### 方式一：通过 Vercel 网站部署（推荐）

1. 访问 https://vercel.com
2. 使用GitHub账号登录
3. 点击 "Add New..." → "Project"
4. 选择你刚才创建的 `ai-draw-guess` 仓库
5. 点击 "Import"
6. **重要：配置环境变量**
   - 在 "Environment Variables" 部分
   - 添加变量名：`DASHSCOPE_API_KEY`
   - 添加变量值：你的阿里云百炼API密钥
   - 选择环境：Production, Preview, Development（全选）
7. 点击 "Deploy"
8. 等待部署完成（约1-2分钟）

### 方式二：通过 Vercel CLI 部署

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
cd D:/ycqclaudePro/ai-draw-guess
vercel

# 设置环境变量
vercel env add DASHSCOPE_API_KEY

# 生产环境部署
vercel --prod
```

---

## 环境变量配置

部署到Vercel后，必须配置以下环境变量：

| 变量名 | 说明 | 示例值 |
|--------|------|--------|
| `DASHSCOPE_API_KEY` | 阿里云百炼平台API密钥 | `sk-xxxxx` |

### 在Vercel中添加环境变量

1. 进入项目的 Settings → Environment Variables
2. 添加 `DASHSCOPE_API_KEY`
3. 输入你的API密钥
4. 选择应用的环境（Production/Preview/Development）
5. 点击 Save
6. 重新部署项目使环境变量生效

---

## 注意事项

⚠️ **安全提醒**：
- `.env.local` 文件已被 `.gitignore` 忽略，不会上传到GitHub
- 永远不要将API密钥提交到公开仓库
- 使用 `.env.example` 作为环境变量模板

✅ **部署检查清单**：
- [ ] 代码已推送到GitHub
- [ ] Vercel项目已创建
- [ ] 环境变量 `DASHSCOPE_API_KEY` 已配置
- [ ] 部署成功并可以访问
- [ ] 测试画布绘图功能
- [ ] 测试AI猜测功能

---

## 更新部署

每次推送代码到GitHub的main分支，Vercel会自动重新部署：

```bash
cd D:/ycqclaudePro/ai-draw-guess
git add .
git commit -m "Update: 描述你的更改"
git push
```

---

## 自定义域名（可选）

1. 在Vercel项目的 Settings → Domains
2. 添加你的自定义域名
3. 按照提示配置DNS记录
4. 等待DNS生效（可能需要几分钟到几小时）

---

## 故障排查

### 问题：API调用失败

**解决方案**：
1. 检查Vercel环境变量是否正确配置
2. 确认API密钥有效且有足够额度
3. 查看Vercel的Function Logs

### 问题：画布无法绘图

**解决方案**：
1. 检查浏览器控制台是否有错误
2. 确认JavaScript已启用
3. 尝试清除浏览器缓存

### 问题：部署后页面空白

**解决方案**：
1. 检查Vercel的Build Logs
2. 确认所有依赖都已正确安装
3. 检查是否有TypeScript类型错误
