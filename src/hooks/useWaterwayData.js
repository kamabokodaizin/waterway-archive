import { useEffect, useState } from 'react'

export function useWaterwayData() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function loadData() {
      try {
        const response = await fetch(
          '/data/waterways.json',
        )

        if (!response.ok) {
          throw new Error(
            `水路データを取得できませんでした（${response.status}）`,
          )
        }

        const result = await response.json()

        if (!Array.isArray(result.groups)) {
          throw new Error(
            'groupsが正しく設定されていません。',
          )
        }

        if (!Array.isArray(result.attributes)) {
          throw new Error(
            'attributesが正しく設定されていません。',
          )
        }

        if (!Array.isArray(result.areas)) {
          throw new Error(
            'areasが正しく設定されていません。',
          )
        }

        if (!Array.isArray(result.waterways)) {
          throw new Error(
            'waterwaysが正しく設定されていません。',
          )
        }

        if (result.attributes.length !== 56) {
          throw new Error(
            `属性数が56項目ではありません。現在は${result.attributes.length}項目です。`,
          )
        }

        const groupIds = new Set(
          result.groups.map((group) => group.id),
        )

        if (groupIds.size !== result.groups.length) {
          throw new Error(
            'グループIDが重複しています。',
          )
        }

        const attributeIds = new Set()
        const attributeIndexes = new Set()

        result.attributes.forEach((attribute) => {
          if (
            !attribute.id ||
            !attribute.name ||
            !attribute.group ||
            !Array.isArray(attribute.path)
          ) {
            throw new Error(
              `${attribute.index ?? '不明'}番目の属性情報が不足しています。`,
            )
          }

          if (!groupIds.has(attribute.group)) {
            throw new Error(
              `${attribute.name}のグループが登録されていません。`,
            )
          }

          if (attributeIds.has(attribute.id)) {
            throw new Error(
              `属性ID「${attribute.id}」が重複しています。`,
            )
          }

          if (attributeIndexes.has(attribute.index)) {
            throw new Error(
              `属性番号「${attribute.index}」が重複しています。`,
            )
          }

          attributeIds.add(attribute.id)
          attributeIndexes.add(attribute.index)
        })

        for (let index = 1; index <= 56; index += 1) {
          if (!attributeIndexes.has(index)) {
            throw new Error(
              `属性番号${index}が登録されていません。`,
            )
          }
        }

        const areaIds = new Set(
          result.areas.map((area) => area.id),
        )

        if (areaIds.size !== result.areas.length) {
          throw new Error(
            '区画IDが重複しています。',
          )
        }

        const waterwayIds = new Set()

        result.waterways.forEach((waterway) => {
          if (
            !waterway.id ||
            !waterway.name ||
            !waterway.area ||
            !waterway.model
          ) {
            throw new Error(
              `${
                waterway.name ?? '名称不明'
              }の基本情報が不足しています。`,
            )
          }

          if (waterwayIds.has(waterway.id)) {
            throw new Error(
              `水路ID「${waterway.id}」が重複しています。`,
            )
          }

          waterwayIds.add(waterway.id)

          if (!areaIds.has(waterway.area)) {
            throw new Error(
              `${waterway.name}の区画「${waterway.area}」が登録されていません。`,
            )
          }

          if (!Array.isArray(waterway.vector)) {
            throw new Error(
              `${waterway.name}のベクトルが配列ではありません。`,
            )
          }

          if (waterway.vector.length !== 56) {
            throw new Error(
              `${waterway.name}のベクトルが56桁ではありません。現在は${waterway.vector.length}桁です。`,
            )
          }

          const invalidValue = waterway.vector.some(
            (value) => value !== 0 && value !== 1,
          )

          if (invalidValue) {
            throw new Error(
              `${waterway.name}のベクトルに0または1以外の値があります。`,
            )
          }
        })

        result.attributes.sort(
          (first, second) =>
            first.index - second.index,
        )

        if (!cancelled) {
          setData(result)
          setError('')
        }
      } catch (loadError) {
        console.error(loadError)

        if (!cancelled) {
          setData(null)
          setError(
            loadError instanceof Error
              ? loadError.message
              : 'データの読み込み中にエラーが発生しました。',
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadData()

    return () => {
      cancelled = true
    }
  }, [])

  return {
    data,
    error,
    loading,
  }
}