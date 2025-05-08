/**
 * AlertModal 컴포넌트
 *
 * 알림, 확인, 삭제 등의 작업을 위한 모달 컴포넌트입니다.
 * contentType에 따라 다양한 스타일과 메시지를 표시합니다.
 */
import { MODAL_MESSAGE } from '@/constants/messages'
import { cn } from '@/lib/utils/classnames'
import { AlertModalProps } from '@/types/componentTypes'
import { X } from 'lucide-react'
import ReactModal from 'react-modal'

export default function AlertModal({
  contentType,
  content,
  isOpen,
  onOpen,
  onClose,
  onConfirm,
}: AlertModalProps) {
  // 모달 콘텐츠 설정 - 직접 전달된 content 또는 contentType에 따른 기본 메시지 사용
  const { title, description, buttonText, showSecondButton } =
    content || MODAL_MESSAGE[contentType]

  return (
    <ReactModal
      isOpen={isOpen}
      ariaHideApp={false}
      onRequestClose={onClose}
      onAfterOpen={onOpen}
      overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      className={cn(
        'relative bg-white rounded-lg p-8 max-w-lg mx-auto flex flex-col items-center',
        contentType === 'delete' && 'border-2 border-red-500',
      )}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
      >
        <X size={24} />
      </button>

      {/* 모달 타입에 따른 아이콘 표시 */}
      <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-6">
        <span className="text-3xl text-gray-400">
          {contentType === 'delete'
            ? '🗑️'
            : contentType === 'done'
              ? '✅'
              : '✏️'}
        </span>
      </div>

      {/* 모달 제목과 설명 */}
      <div className="text-center mb-6">
        <h2 className="text-3xl font-semibold mb-2">{title}</h2>
        <p className="text-lg text-gray-600">{description}</p>
      </div>

      {/* 버튼 영역 */}
      <div className="flex flex-col sm:flex-row gap-4 w-full">
        {/* 확인 버튼 */}
        <button
          onClick={onConfirm}
          className="w-full py-2 px-4 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
        >
          {buttonText || MODAL_MESSAGE[contentType].buttonText}
        </button>

        {/* 취소 버튼 (삭제 모달 등에서 표시) */}
        {showSecondButton && (
          <button
            onClick={onClose}
            className="w-full py-2 px-4 border border-blue-500 text-blue-500 rounded-md hover:bg-blue-50 transition-colors"
          >
            {MODAL_MESSAGE.delete.buttonText2}
          </button>
        )}
      </div>
    </ReactModal>
  )
}
