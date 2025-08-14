import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Modal } from 'react-native';
import { ClothingRecommendation } from '@/types/weather';

interface ClothingRecommendationsProps {
  recommendations: ClothingRecommendation[];
}

export default function ClothingRecommendations({ recommendations }: ClothingRecommendationsProps) {
  const [showAllOutfits, setShowAllOutfits] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const getMainOutfitImage = () => {
    if (recommendations.length > 0 && recommendations[0].items.length > 0) {
      return recommendations[0].items[0].imageUrl;
    }
    return 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=300&fit=crop';
  };

  const getMainOutfitDescription = () => {
    if (recommendations.length > 0) {
      const mainItems = recommendations[0].items.slice(0, 2).map(item => item.name).join(' & ');
      return mainItems;
    }
    return 'Light cotton shirt & sunglasses';
  };

  const getMainOutfitReason = () => {
    if (recommendations.length > 0) {
      return recommendations[0].reason;
    }
    return 'Perfect for sunny weather. Stay cool and protected from UV rays with breathable fabrics and essential accessories.';
  };

  const openOutfitsModal = (category: string) => {
    setSelectedCategory(category);
    setShowAllOutfits(true);
  };

  const closeOutfitsModal = () => {
    setShowAllOutfits(false);
    setSelectedCategory(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Today's Outfit Suggestion</Text>
      
      <View style={styles.mainOutfitCard}>
        <Image 
          source={{ uri: getMainOutfitImage() }} 
          style={styles.mainOutfitImage}
          resizeMode="cover"
        />
        
        <View style={styles.outfitDescription}>
          <Text style={styles.outfitTitle}>{getMainOutfitDescription()}</Text>
          <Text style={styles.outfitReason}>{getMainOutfitReason()}</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.seeMoreButton}
          onPress={() => openOutfitsModal('all')}
        >
          <Text style={styles.seeMoreText}>See More Outfits</Text>
        </TouchableOpacity>
      </View>

      {/* Modal for showing all outfits */}
      <Modal
        visible={showAllOutfits}
        animationType="slide"
        transparent={true}
        onRequestClose={closeOutfitsModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {selectedCategory === 'all' ? 'All Outfit Suggestions' : `${selectedCategory} Outfits`}
              </Text>
              <TouchableOpacity onPress={closeOutfitsModal} style={styles.closeButton}>
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.modalScrollView}>
              {recommendations.map((recommendation, index) => (
                <View key={index} style={styles.modalOutfitCard}>
                  <View style={styles.modalOutfitHeader}>
                    <Text style={styles.modalCategoryIcon}>{recommendation.icon}</Text>
                    <Text style={styles.modalCategoryTitle}>{recommendation.category}</Text>
                  </View>
                  
                  <Text style={styles.modalReason}>{recommendation.reason}</Text>
                  
                  <View style={styles.modalItemsContainer}>
                    {recommendation.items.map((item, itemIndex) => (
                      <View key={itemIndex} style={styles.modalItemContainer}>
                        <Image 
                          source={{ uri: item.imageUrl }} 
                          style={styles.modalItemImage}
                          resizeMode="cover"
                        />
                        <Text style={styles.modalItemText}>{item.name}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
    textAlign: 'left',
  },
  mainOutfitCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  mainOutfitImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
  },
  outfitDescription: {
    marginBottom: 20,
  },
  outfitTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  outfitReason: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  seeMoreButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  seeMoreText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    width: '90%',
    maxHeight: '80%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: 'bold',
  },
  modalScrollView: {
    padding: 20,
  },
  modalOutfitCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  modalOutfitHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  modalCategoryIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  modalCategoryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  modalReason: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 12,
    lineHeight: 20,
  },
  modalItemsContainer: {
    gap: 8,
  },
  modalItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  modalItemImage: {
    width: 40,
    height: 40,
    borderRadius: 8,
  },
  modalItemText: {
    fontSize: 14,
    color: '#374151',
    flex: 1,
  },
});