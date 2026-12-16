import type { ComponentProps } from 'react';
import ReactMarkdown from 'react-markdown';
import { Link } from 'react-router-dom';
import remarkGfm from 'remark-gfm';

import deleteAccountMd from '@/content/delete-account.md?raw';
import privacyMd from '@/content/privacy.md?raw';
import termsMd from '@/content/terms.md?raw';
import { Seo } from '@/components/Seo';

interface LegalProps {
  title: string;
  description: string;
  /** 자리표시자가 남은 초안이면 true. 안내 문구를 보이고 검색에서 뺍니다. 공개할 때 false로 */
  draft: boolean;
  markdown: string;
}

/** 사이트 안 주소(/privacy/ 등)는 새로 고침 없이 이동하게 합니다 */
function MarkdownLink({ href = '', children, ...rest }: ComponentProps<'a'>) {
  if (href.startsWith('/')) return <Link to={href}>{children}</Link>;
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}

function LegalPage({ title, description, draft, markdown }: LegalProps) {
  return (
    <>
      <Seo title={title} description={description} noindex={draft} />
      <article className="mx-auto max-w-reading px-5 pb-24 pt-10">
        {draft && (
          <p
            role="note"
            className="mb-6 mt-0 rounded-card border-hairline border-line bg-highlight px-4 py-3 text-[15px]"
          >
            이 문서는 <strong>초안</strong>이에요. <code>[대괄호]</code> 값을 모두 채우고 법무
            검토를 마친 뒤 <code>draft</code>를 <code>false</code>로 바꿔 공개해 주세요.
          </p>
        )}
        <h1 className="mb-5 text-[40px]">{title}</h1>
        <div className="prose max-w-none prose-headings:font-hand prose-headings:text-ink prose-h2:mt-10 prose-h2:border-b-hairline prose-h2:border-line prose-h2:pb-2 prose-h2:text-[28px] prose-h3:mt-6 prose-h3:text-[22px] prose-p:text-ink prose-a:text-primary prose-strong:text-ink prose-code:rounded prose-code:bg-butter prose-code:px-1.5 prose-code:font-normal prose-code:before:content-none prose-code:after:content-none prose-li:text-ink prose-table:block prose-table:overflow-x-auto prose-table:text-[15px] prose-th:border-hairline prose-th:border-line prose-th:bg-primary-soft prose-th:px-3 prose-th:py-2 prose-th:text-left prose-td:border-hairline prose-td:border-line prose-td:px-3 prose-td:py-2">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ a: MarkdownLink }}>
            {markdown}
          </ReactMarkdown>
        </div>
      </article>
    </>
  );
}

export function Privacy() {
  return (
    <LegalPage
      title="개인정보 처리방침"
      description="알콩이 어떤 정보를 왜 모으고, 얼마나 보관하며, 어떻게 지우는지 알려 드려요."
      draft
      markdown={privacyMd}
    />
  );
}

export function Terms() {
  return (
    <LegalPage
      title="이용약관"
      description="알콩을 이용할 때 지켜 주실 내용과 서로의 권리·책임을 정리했어요."
      draft
      markdown={termsMd}
    />
  );
}

export function DeleteAccount() {
  return (
    <LegalPage
      title="계정 삭제 안내"
      description="알콩 계정과 데이터를 지우는 방법과, 지워지는 정보·보관 기간을 알려 드려요."
      draft
      markdown={deleteAccountMd}
    />
  );
}
